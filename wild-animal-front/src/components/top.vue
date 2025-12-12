<template>
  <div class="top">
    <div class="top1">
        <div class="top2">
            <img src="../assets/image/logo.png">
            <div class="top3">
                <div @click="toPage('index')" class="top4" :class="$route.path == '/'?'active':''">
                    主页
                </div>
                <div @click="toPage('animal')" class="top4" :class="$route.path == '/animal'?'active':''">
                    动物信息
                </div>
                <div @click="toPage('breeder')" class="top4" :class="$route.path == '/breeder'?'active':''">
                    团队成员
                </div>
                <div @click="toPage('route')" class="top4" :class="$route.path == '/route'?'active':''">
                    游览路线
                </div>
                <div @click="toPage('perform')" class="top4" :class="$route.path == '/perform'?'active':''">
                    展演信息
                </div>
                <div @click="toPage('reservation')" class="top4" :class="$route.path == '/reservation'?'active':''">
                    预约购票
                </div>
                <div @click="toPage('suggest')" class="top4" :class="$route.path == '/suggest'?'active':''">
                    意见反馈
                </div>
                <div @click="toPage('blog')" class="top4" :class="$route.path == '/blog'?'active':''">
                    最新新闻与博客
                </div>
                <div @click="toPage('about')" class="top4" :class="$route.path == '/about'?'active':''">
                    关于
                </div>
            </div>
            <i style="color:#ffffff;font-size:20px" class="el-icon-user"></i>
            <div class="top5" >
                <span @click="toCenter">{{user.userName}}</span>
                <div class="top6" @click="loginOut">
                    <i class="el-icon-right"></i>
                </div>
            </div>
        </div>
    </div>
  </div>
</template>

<script>
  import {getUser} from '../api/api'
  export default {
    data() {
      return{
        user: {},
      }
    },
    methods: {
        getUserInfo() {
          getUser().then(res => {
                if(res.code == 1000) {
                    this.user = res.data
                }
          })
        },
        loginOut() {
            this.$store.dispatch('logout').then(() => {
            window.localStorage.removeItem("user_info")
            window.localStorage.removeItem("user_token")
            this.$message({
                message: '退出成功',
                type: 'success'
            });
            this.$router.push("/login")
            })
        },
        toCenter() {
            this.$router.push("/center")
        },
        toPage(name) {
          if(name == 'about') {
              this.$router.push("/about")
          } else if (name == 'index') {
              this.$router.push("/")
          } else if (name == "animal") {
              this.$router.push("/animal")
          } else if (name == "breeder") {
              this.$router.push("/breeder")
          } else if (name == "route") {
              this.$router.push("/route")
          } else if (name == "perform") {
              this.$router.push("/perform")
          } else if (name == "reservation") {
              this.$router.push("/reservation")
          } else if (name == "blog") {
              this.$router.push("/blog")
          } else if (name == "about") {
              this.$router.push("/about")
          } else if (name == "suggest") {
              this.$router.push("/suggest")
          }
        },
    },
    created() {
     
    },
    mounted() {
      this.getUserInfo()
    }
 }
</script>

<style scoped>
@import url('../assets/css/top.css');
</style>