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
        placeholder="请输入用户名"
        prefix-icon="el-icon-user"
        v-model="username">
      </el-input>
      <el-input
        style="width:70%;margin-top:20px"
        placeholder="请输入邮箱"
        prefix-icon="el-icon-coordinate"
        v-model="email">
      </el-input>
      <el-input
        style="width:70%;margin-top:20px"
        placeholder="请输入手机号"
        prefix-icon="el-icon-mouse"
        v-model="tel">
      </el-input>
      <el-input
        style="width:70%;margin-top:20px"
        placeholder="请输入登录密码"
        type="password"
        prefix-icon="el-icon-bottom-right"
        v-model="password">
      </el-input>
      <el-input
        style="width:70%;margin-top:20px"
        placeholder="请输入确认密码"
        type="password"
        prefix-icon="el-icon-top-right"
        v-model="conPassword">
      </el-input>
     
      <div class="login3" @click="saveUser">
        注 册
      </div>
      <div class="login4">
        <div class="login5" @click="toLogin">
          登录？
        </div>
        <div class="login5" @click="toForget">
          忘记密码？
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import {saveUser} from '../../api/api'
  import {GVerify} from '../../utils/GVerify'
  export default {
    data() {
      return{
        loginAccount:"",
        email: "",
        tel: "",
        username: "",
        password: "",
        conPassword: "",
        verifyCode: "",
        imgData: "",
        code: "",
      }
    },
    methods: {
      toLogin() {
        this.$router.push("/login")
      },
      toForget() {
        this.$router.push("/forget")
      },
      saveUser() {

        if(!this.loginAccount) {
            this.$message({
                message: '请输入登录账号',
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
        if(!this.username) {
            this.$message({
                message: '请输入用户名',
                type: 'warning'
            });
            return;
        }
        if(!this.email) {
          this.$message({
              message: '请输入邮箱',
              type: 'warning'
          });
          return;
        }
        var regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/; // 邮箱正则表达式
        if (!regex.test(this.email)) {
            this.$message({
                message: '请输入正确的邮箱格式',
                type: 'warning'
            });
            return;
        }
        if(!this.tel) {
            this.$message({
                message: '请输入联系方式',
                type: 'warning'
            });
            return;
        }
        if (this.password != this.conPassword) {
          this.$message({
              message: '确认密码错误',
              type: 'warning'
          });
          return;
        }
        var param = {
            loginAccount: this.loginAccount,
            password: this.password,
            userName: this.username,
            userType: 1,
            email: this.email,
            tel: this.tel,
        }
        saveUser(param).then(res => {
            if (res.code == 1000) {
                this.$message({
                    message: '注册成功,正在前往登录页...',
                    type: 'success'
                });
                var that = this
                setTimeout(function() {
                    that.$router.push("/login")
                },500)
            } else {
                this.$message({
                    message: res.message,
                    type: 'warning'
                });
            }
        })
      }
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
  font-family: '宋体';
  width: 100%;
  height: 100%;
  background-image: url('../../assets/image/login-back.jpeg');
  background-size: 100%;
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