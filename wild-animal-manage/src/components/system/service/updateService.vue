<template>
<div>
  <el-dialog title="编辑园区设施维修" width="40%" :destroy-on-close="true" :visible.sync="updateVisible" :before-close="handleClose">
    <el-form :model="form" :rules="rules" ref="ruleForm">
      <el-row :gutter="10">
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">
                园区:
                </span>
            <div style="width:100%">
                <el-form-item prop="park" style="margin-bottom:0">
                    <el-select size="mini" v-model="form.park" placeholder="请选择所属园区">
                        <el-option
                        v-for="(item,index) in park"
                        :key="index"
                        :label="item.name"
                        :value="item.name">
                        </el-option>
                    </el-select>
                </el-form-item>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">内容:</span>
            <div style="width:100%">
                <el-input type="textarea" v-model="form.content"></el-input>
            </div>
        </el-col>
      </el-row>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button size="mini" type="primary" @click="submit">确 定</el-button>
      <el-button size="mini" @click="handleClose">取 消</el-button>
    </div>
  </el-dialog>
</div>
</template>

<script>
  import {editDataService,getDataServiceById,getDataParkList} from '../../../api/api'
  export default {
    data() {
      return{
        formLabelWidth: '80px',
        park: [],
        form: {
          park: "",
          content: "",
          state: "",
        },
        rules: {
          park: [
            { required: true, message: '请输入园区', trigger: 'blur' },
          ],
          content: [
            { required: true, message: '请输入内容', trigger: 'blur' },
          ],
          state: [
            { required: true, message: '请选择维修状态', trigger: 'blur' },
          ],
        },
      }
    },
    props: ['updateVisible','updateId'],
    methods: {
      getDataParkList() {
          getDataParkList().then(res => {
              if (res.code == 1000) {
                  this.park = res.data
              }
          })
      },
      submit() {
        this.$refs["ruleForm"].validate((valid) => {
          if (valid) {
            editDataService(this.form).then(res => {
              if(res.code == 1000) {
                this.$notify.success({
                  title: '成功',
                  message: "保存成功"
                });
                this.handleClose();
              } else {
                this.$notify.error({
                  title: '错误',
                  message: res.message
                });
              }
            })
          } else {
            return false;
          }
        });
      },
      handleClose() {
        this.$emit("updateFalse")
      },
     
    },
    created() {
     
    },
    mounted() {
      this.getDataParkList()
    },
    watch: {
      updateId(newVal) {
        if(newVal) {
          getDataServiceById({id:newVal}).then(res => {
            if(res.code == 1000) {
              this.form = res.data
              this.form.state = res.data.state + ""
            } else {
              this.$notify.error({
                title: '错误',
                message: res.message
              });
            }
          })
        }
        
      }
    }
 }
</script>

<style lang=scss scoped>
  .el-col {
      display: flex;
      flex-direction: row;
      align-items: center;
      margin-top: 12px
  }
  .search-title {
      font-family: '黑体';
      float: right;
      white-space: nowrap;
      font-size: 14px;
      width: 84px;
      text-align: right;
  }
  .el-tree {
      border: 1px solid #BDC1C9;
  }
</style>