<template>
<div>
  <el-dialog title="编辑系统说明" width="40%" :destroy-on-close="true" :visible.sync="updateVisible" :before-close="handleClose">
    <el-form :model="form" :rules="rules" ref="ruleForm">
      <el-row :gutter="10">
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">
                电话:
                </span>
            <div style="width:100%">
                <el-form-item prop="tel" style="margin-bottom:0">
                    <el-input v-model="form.tel" size="mini" placeholder="请输入电话" autocomplete="off"></el-input>
                </el-form-item>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">
                名称:
                </span>
            <div style="width:100%">
                <el-form-item prop="name" style="margin-bottom:0">
                    <el-input v-model="form.name" size="mini" placeholder="请输入名称" autocomplete="off"></el-input>
                </el-form-item>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">
                邮箱:
                </span>
            <div style="width:100%">
                <el-form-item prop="email" style="margin-bottom:0">
                    <el-input v-model="form.email" size="mini" placeholder="请输入邮箱" autocomplete="off"></el-input>
                </el-form-item>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">
                开放日:
                </span>
            <div style="width:100%">
                <el-form-item prop="open" style="margin-bottom:0">
                    <el-input v-model="form.open" size="mini" placeholder="请输入开放日" autocomplete="off"></el-input>
                </el-form-item>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">
                开放时间:
                </span>
            <div style="width:100%">
                <el-form-item prop="openTime" style="margin-bottom:0">
                    <el-input v-model="form.openTime" size="mini" placeholder="请输入开放时间" autocomplete="off"></el-input>
                </el-form-item>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">
                准备关闭时间:
                </span>
            <div style="width:100%">
                <el-form-item prop="readyClose" style="margin-bottom:0">
                    <el-input v-model="form.readyClose" size="mini" placeholder="请输入准备关闭时间" autocomplete="off"></el-input>
                </el-form-item>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">
                关闭时间:
                </span>
            <div style="width:100%">
                <el-form-item prop="closeTime" style="margin-bottom:0">
                    <el-input v-model="form.closeTime" size="mini" placeholder="请输入关闭时间" autocomplete="off"></el-input>
                </el-form-item>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">
                关闭日:
                </span>
            <div style="width:100%">
                <el-form-item prop="close" style="margin-bottom:0">
                    <el-input v-model="form.close" size="mini" placeholder="请输入关闭日" autocomplete="off"></el-input>
                </el-form-item>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">
                地址:
                </span>
            <div style="width:100%">
                <el-form-item prop="address" style="margin-bottom:0">
                    <el-input v-model="form.address" size="mini" placeholder="请输入地址" autocomplete="off"></el-input>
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
  import {editDataRemark,getDataRemarkById} from '../../../api/api'
  export default {
    data() {
      return{
        formLabelWidth: '80px',
        form: {
          tel: "",
          name: "",
          email: "",
          open: "",
          openTime: "",
          readyClose: "",
          closeTime: "",
          close: "",
          address: "",
        },
        rules: {
          tel: [
            { required: true, message: '请输入电话', trigger: 'blur' },
          ],
          name: [
            { required: true, message: '请输入名称', trigger: 'blur' },
          ],
          email: [
            { required: true, message: '请输入邮箱', trigger: 'blur' },
          ],
          open: [
            { required: true, message: '请输入开放日', trigger: 'blur' },
          ],
          openTime: [
            { required: true, message: '请输入开放时间', trigger: 'blur' },
          ],
          readyClose: [
            { required: true, message: '请输入准备关闭时间', trigger: 'blur' },
          ],
          closeTime: [
            { required: true, message: '请输入关闭时间', trigger: 'blur' },
          ],
          close: [
            { required: true, message: '请输入关闭日', trigger: 'blur' },
          ],
          address: [
            { required: true, message: '请输入地址', trigger: 'blur' },
          ],
        },
      }
    },
    props: ['updateVisible','updateId'],
    methods: {
      submit() {
        this.$refs["ruleForm"].validate((valid) => {
          if (valid) {
            editDataRemark(this.form).then(res => {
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
      
    },
    watch: {
      updateId(newVal) {
        if(newVal) {
          getDataRemarkById({id:newVal}).then(res => {
            if(res.code == 1000) {
              this.form = res.data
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