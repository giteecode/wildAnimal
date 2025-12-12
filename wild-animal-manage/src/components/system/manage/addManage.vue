<template>
<div>
  <el-dialog title="新增园区管理员" width="40%" :destroy-on-close="true" :visible.sync="addUserVisible" :before-close="handleClose">
    <el-form :model="form" :rules="rules" ref="ruleForm">
      <el-row :gutter="10">
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">用户昵称:</span>
            <div style="width:100%">
              <el-form-item prop="userName" style="margin-bottom:0">
                <el-input v-model="form.userName" size="mini" placeholder="请输入用户昵称" autocomplete="off"></el-input>
              </el-form-item>
            </div>
        </el-col>
        
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">手机号码:</span>
            <div style="width:100%">
              <el-form-item prop="tel" style="margin-bottom:0">
                <el-input v-model="form.tel" size="mini" placeholder="请输入手机号码" autocomplete="off"></el-input>
              </el-form-item>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">&nbsp;&nbsp;&nbsp;&nbsp;邮箱:</span>
            <div style="width:100%">
              <el-form-item prop="email" style="margin-bottom:0">
                <el-input v-model="form.email" size="mini" placeholder="请输入邮箱" autocomplete="off"></el-input>
              </el-form-item>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">登陆账号:</span>
            <div style="width:100%">
              <el-form-item prop="loginAccount" style="margin-bottom:0">
                <el-input v-model="form.loginAccount" size="mini" placeholder="请输入登陆账号" autocomplete="off"></el-input>
              </el-form-item>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">用户密码:</span>
            <div style="width:100%">
              <el-form-item prop="password" style="margin-bottom:0">
                <el-input v-model="form.password" show-password size="mini" placeholder="请输入用户密码" autocomplete="off"></el-input>
              </el-form-item>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">用户性别:</span>
            <div style="width:100%">
              <el-form-item prop="sex" style="margin-bottom:0">
                <el-select size="mini" v-model="form.sex" placeholder="请选择用户性别">
                  <el-option label="男" value="0"></el-option>
                  <el-option label="女" value="1"></el-option>
                </el-select>
              </el-form-item>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">状态:</span>
            <div style="width:100%">
              <el-form-item prop="name" style="margin-bottom:0">
                  <el-radio-group style="margin-top:1px;height:40px;display:flex;align-items: center" v-model="form.status">
                    <el-radio label="0">正常</el-radio>
                    <el-radio label="1">停用</el-radio>
                  </el-radio-group>
              </el-form-item>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">所属园区:</span>
            <div style="width:100%">
              <el-select size="mini" v-model="form.park" placeholder="请选择所属园区">
                  <el-option
                  v-for="(item,index) in park"
                  :key="index"
                  :label="item.name"
                  :value="item.name">
                  </el-option>
              </el-select>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">部门:</span>
            <div style="width:100%">
              <el-form-item prop="dept" style="margin-bottom:0">
                <el-select size="mini" v-model="form.dept" placeholder="请选择部门">
                  <el-option v-for="(item,index) in dept" :key="index" :label="item.name" :value="item.name"></el-option>
                </el-select>
              </el-form-item>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">岗位:</span>
            <div style="width:100%">
              <el-form-item prop="agree" style="margin-bottom:0">
                <el-select size="mini" v-model="form.agree" placeholder="请选择岗位">
                  <el-option v-for="(item,index) in post" :key="index" :label="item.name" :value="item.name"></el-option>
                </el-select>
              </el-form-item>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">教育背景:</span>
            <div style="width:100%">
              <el-input type="textarea" v-model="form.education"></el-input>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">工作经验:</span>
            <div style="width:100%">
              <el-input type="textarea" v-model="form.work"></el-input>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">&nbsp;&nbsp;&nbsp;&nbsp;技能:</span>
            <div style="width:100%">
              <el-input type="textarea" v-model="form.skill"></el-input>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">个人简介:</span>
            <div style="width:100%">
              <el-input type="textarea" v-model="form.introduce"></el-input>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">岗位职责:</span>
            <div style="width:100%">
              <el-input type="textarea" v-model="form.duty"></el-input>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">&nbsp;&nbsp;&nbsp;&nbsp;薪资:</span>
            <div style="width:100%">
              <el-input size="mini" type="number" v-model="form.salary"></el-input>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">&nbsp;&nbsp;&nbsp;&nbsp;快手:</span>
            <div style="width:100%">
              <el-input size="mini" v-model="form.kwai"></el-input>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">&nbsp;&nbsp;小红书:</span>
            <div style="width:100%">
              <el-input size="mini" v-model="form.red"></el-input>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">&nbsp;&nbsp;&nbsp;&nbsp;微博:</span>
            <div style="width:100%">
              <el-input size="mini" v-model="form.weibo"></el-input>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">&nbsp;&nbsp;&nbsp;&nbsp;抖音:</span>
            <div style="width:100%">
              <el-input size="mini" v-model="form.tiktok"></el-input>
            </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <span class="search-title">&nbsp;&nbsp;&nbsp;&nbsp;备注:</span>
            <div style="width:100%">
              <el-input type="textarea" v-model="form.remark"></el-input>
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
  import {saveUser,getDataParkList,getDataDepartmentList,getDataPostList} from '../../../api/api'
  export default {
    data() {
      return{
        formLabelWidth: '80px',
        dept: [],
        post: [],
        park: [], 
        form: {
          userName: "",
          loginAccount: "",
          userType: 2,
          email: "",
          tel: "",
          sex: "",
          avatar: "",
          password: "",
          status: "0",
          remark: "",
          education: "",
          work: "",
          skill: "",
          introduce: "",
          park: "",
          salary: "",
          duty: "",
          kwai: "",
          red: "",
          weibo: "",
          tiktok: "",
          dept: "",
          agree: "",
        },
        rules: {
          userName: [
            { required: true, message: '请输入用户昵称', trigger: 'blur' },
          ],
          loginAccount: [
            { required: true, message: '请输入登陆账号', trigger: 'blur' },
          ],
          password: [
            { required: true, message: '请输入登陆密码', trigger: 'blur' },
          ],
          tel: [
            { required: true, message: '请输入联系方式', trigger: 'blur' },
          ],
          email: [
            { required: true, message: '请输入邮箱', trigger: 'blur' },
          ],
          sex: [
            { required: true, message: '请选择性别', trigger: 'blur' },
          ],
          education: [
            { required: true, message: '请输入教育背景', trigger: 'blur' },
          ],
          work: [
            { required: true, message: '请输入工作经验', trigger: 'blur' },
          ],
          skill: [
            { required: true, message: '请输入工作技能', trigger: 'blur' },
          ],
          introduce: [
            { required: true, message: '请输入个人评价', trigger: 'blur' },
          ],
          park: [
            { required: true, message: '请选择园区', trigger: 'blur' },
          ],
          salary: [
            { required: true, message: '请输入薪资', trigger: 'blur' },
          ],
          duty: [
            { required: true, message: '请输入岗位职责', trigger: 'blur' },
          ],
          kwai: [
            { required: true, message: '请输入快手地址', trigger: 'blur' },
          ],
          red: [
            { required: true, message: '请输入小红书地址', trigger: 'blur' },
          ],
          weibo: [
            { required: true, message: '请输入微博地址', trigger: 'blur' },
          ],
          tiktok: [
            { required: true, message: '请输入抖音地址', trigger: 'blur' },
          ],
          dept: [
            { required: true, message: '请选择部门', trigger: 'blur' },
          ],
          agree: [
            { required: true, message: '请选择岗位', trigger: 'blur' },
          ],
        }
      }
    },
    props: ['addUserVisible'],
    methods: {
      getDataDepartmentList() {
        getDataDepartmentList().then(res => {
          if (res.code == 1000) {
            this.dept = res.data
          }
        })
      },
      getDataPostList() {
        getDataPostList().then(res => {
          if (res.code == 1000) {
            this.post = res.data
          }
        })
      },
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
            saveUser(this.form).then(res => {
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
        this.form = {
          userName: "",
          loginAccount: "",
          userType: 2,
          email: "",
          tel: "",
          sex: "",
          avatar: "",
          password: "",
          status: "0",
          remark: "",
          education: "",
          work: "",
          skill: "",
          introduce: "",
          park: "",
          salary: "",
          duty: "",
          kwai: "",
          red: "",
          weibo: "",
          tiktok: "",
          dept: "",
          agree: "",
        }
        this.$emit("addUserFalse")
      },
    },
    created() {
     
    },
    mounted() {
      this.getDataParkList()
      this.getDataDepartmentList()
      this.getDataPostList()
    }
 }
</script>

<style  scoped>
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
      width: 63px;
      text-align: right;
  }
</style>