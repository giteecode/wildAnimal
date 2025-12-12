<template>
  <div class="login">
    <div class="login1">
      <img src="../../assets/image/logo.png">
      <el-input
        style="width:70%;margin-top:20px"
        placeholder="请输入登录账号"
        prefix-icon="el-icon-user-solid"
        v-model="loginAccount">
      </el-input>
      <el-input
        style="width:70%;margin-top:20px"
        placeholder="请输入登录密码"
        type="password"
        prefix-icon="el-icon-right"
        v-model="password">
      </el-input>
     
      <div class="login3" @click="login">
        登 录
      </div>
      <div class="login4">
        <div class="login5" @click="toRegister">
          注册？
        </div>
        <div class="login5" @click="toForget">
          忘记密码？
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import {login,getUser} from '../../api/api'
  import {GVerify} from '../../utils/GVerify'
  export default {
    data() {
      return{
        loginAccount: "",
        password: "",
        verifyCode: "",
        imgData: "",
        code: "",
      }
    },
    methods: {
      toRegister() {
        this.$router.push("/register")
      },
      toForget() {
        this.$router.push("/forget")
      },
      login() {

          if(!this.loginAccount) {
              this.$message({
                  message: '请输入用户账号',
                  type: 'warning'
              });
              return;
          }
          if(!this.password) {
              this.$message({
                  message: '请输入密码',
                  type: 'warning'
              });
              return;
          }
          var params = {
              loginAccount: this.loginAccount,
              password: this.password,
              type: 0
          }
          login(params).then(res => {
              if(res.code == 1000) {
                  this.$message({
                      message: '登陆成功',
                      type: 'success'
                  });
                  var that = this
                  var token = res.data.token
                  window.localStorage.setItem("user_token",token)
                  this.getUserInfo()
                  setTimeout(function() {
                      that.$router.push("/")
                  },500)
              } else {
                  this.$message.error(res.message);
              }
          })
      },
      getUserInfo() {
          getUser().then(res => {
              if(res.code == 1000) {
                  window.localStorage.setItem("user_info",JSON.stringify(res.data))
              }
          })
      },
    },
    created() {
     
    },
    mounted() {
      this.verifyCode = new GVerify("v_container");
      console.log(this.verifyCode)
      this.imgData = this.verifyCode.options.code;
    }
 }
</script>

<style scoped>
.login {
  width: 100%;
  height: 100%;
  background-image: url('../../assets/image/login-back.jpeg');
  background-size: 100% 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
.login1 {
  width: 40%;
  border-radius: 10px;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  align-items: center;
}
.login1>img {
  margin-top: 20px;
  width: 200px;
}
.login2 {
  width: 70%;
  display: flex;
}
.v_container{
  border-radius: 5px;
  overflow: hidden;
}
.login3 {
  width: 70%;
  height: 40px;
  background-color: #409eff;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #ffffff;
  margin-top:20px;
  margin-bottom: 20px;
  border-radius: 5px;
  cursor: pointer;
}
.login4 {
  display: flex;
  justify-content: space-between;
  width: 90%;
  margin-top: 40px;
  margin-bottom: 20px;
}
.login5 {
  color: #ffffff;
  cursor: pointer;
  font-size: 14px;
}
</style>