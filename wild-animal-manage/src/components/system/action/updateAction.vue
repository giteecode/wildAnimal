<template>
<div>
  <el-dialog title="编辑行为记录" width="40%" :destroy-on-close="true" :visible.sync="updateVisible" :before-close="handleClose">
    <el-form :model="form" :rules="rules" ref="ruleForm">
      <el-row :gutter="10">
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">
                动物:
                </span>
            <div style="width:100%">
                <el-form-item prop="animal" style="margin-bottom:0">
                    <el-select size="mini" v-model="form.animal" placeholder="请选择喂养动物">
                        <el-option
                        v-for="(item,index) in animal"
                        :key="index"
                        :label="item.name + '-' + item.realName"
                        :value="item.name + '-' + item.realName">
                        </el-option>
                    </el-select>
                </el-form-item>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">记录内容:</span>
            <div style="width:100%">
                <el-input type="textarea" v-model="form.content"></el-input>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">
                动物状态:
                </span>
            <div style="width:100%">
                <el-form-item prop="state" style="margin-bottom:0">
                    <el-select size="mini" v-model="form.state" placeholder="请选择动物状态">
                        <el-option
                        label="正常"
                        value="0">
                        </el-option>
                        <el-option
                        label="异常"
                        value="1">
                        </el-option>
                    </el-select>
                </el-form-item>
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
  import {editDataAction,getDataActionById,getDataAnimalList} from '../../../api/api'
  export default {
    data() {
      return{
        animal: [],
        formLabelWidth: '80px',
        form: {
          animal: "",
          content: "",
          state: "",
        },
        rules: {
          animal: [
            { required: true, message: '请选择动物', trigger: 'blur' },
          ],
          content: [
            { required: true, message: '请输入记录', trigger: 'blur' },
          ],
          state: [
            { required: true, message: '请选择动物状态', trigger: 'blur' },
          ],
        },
      }
    },
    props: ['updateVisible','updateId'],
    methods: {
      getDataAnimalList() {
          getDataAnimalList().then(res => {
              if (res.code == 1000) {
                  this.animal = res.data
              }
          })
      },
      submit() {
        this.$refs["ruleForm"].validate((valid) => {
          if (valid) {
            editDataAction(this.form).then(res => {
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
      this.getDataAnimalList()
    },
    watch: {
      updateId(newVal) {
        if(newVal) {
          getDataActionById({id:newVal}).then(res => {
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