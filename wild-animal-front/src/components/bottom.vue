<template>
  <div class="bottom">
    <div class="bottom1">
        <div class="bottom3">
            <div class="bottom4">
                <img src="../assets/image/logo.png">
                <div style="margin-top:10px">
                    倾听自然声,尊重生命权,保护野生动物,我肩责任,大地呼唤,生灵共鸣,守护野性之美,此刻你我同行
                </div>
                <div class="bottom5" style="margin-top:10px">
                    <div class="bottom6">
                        <i class="el-icon-phone-outline"></i>
                    </div>
                    <div style="margin-left:10px">{{remark.tel}}</div>
                </div>
                <div class="bottom5" style="margin-top:10px">
                    <div class="bottom6">
                        <i class="el-icon-location-information"></i>
                    </div>
                    <div style="margin-left:10px">{{remark.name}}</div>
                </div>
                <div class="bottom5" style="margin-top:10px">
                    <div class="bottom6">
                        <i class="el-icon-position"></i>
                    </div>
                    <div style="margin-left:10px">{{remark.email}}</div>
                </div>
            </div>
            <div class="bottom4">
                <div class="bottom8" style="margin-top:10px;font-weight:bold">
                    站内链接
                </div>
                <div @click="toPage('index')" class="bottom7">
                    <i style="color:#6AAF08" class="el-icon-caret-right"></i>主页
                </div>
                <div @click="toPage('animal')" class="bottom7">
                    <i style="color:#6AAF08" class="el-icon-caret-right"></i>动物信息
                </div>
                <div @click="toPage('breeder')" class="bottom7">
                    <i style="color:#6AAF08" class="el-icon-caret-right"></i>团队成员</i>
                </div>
                <div @click="toPage('route')" class="bottom7">
                    <i style="color:#6AAF08" class="el-icon-caret-right"></i>游览路线
                </div>
                <div @click="toPage('perform')" class="bottom7">
                    <i style="color:#6AAF08" class="el-icon-caret-right"></i>展演信息
                </div>
                <div @click="toPage('reservation')" class="bottom7">
                    <i style="color:#6AAF08" class="el-icon-caret-right"></i>预约购票
                </div>
                <div @click="toPage('suggest')" class="bottom7">
                    <i style="color:#6AAF08" class="el-icon-caret-right"></i>意见反馈
                </div>
                <div @click="toPage('my')" class="bottom7">
                    <i style="color:#6AAF08" class="el-icon-caret-right"></i>我的
                </div>
            </div>
            <div class="bottom4">
                <div class="bottom8" style="margin-top:10px;font-weight:bold">
                    开放时间
                </div>
                <div class="bottom7" style="margin-top:15px;border-bottom:1px solid #2F2F30">
                    <i style="color:#6AAF08" class="el-icon-time"></i>开放日:{{remark.open}}
                </div>
                <div class="bottom7" style="margin-top:15px;border-bottom:1px solid #2F2F30">
                    <i style="color:#6AAF08" class="el-icon-time"></i>开放时间:{{remark.open}}
                </div>
                <div class="bottom7" style="margin-top:15px;border-bottom:1px solid #2F2F30">
                    <i style="color:#6AAF08" class="el-icon-time"></i>下午开放时间: {{remark.openTime}}
                </div>
                <div class="bottom7" style="margin-top:15px;border-bottom:1px solid #2F2F30">
                    <i style="color:#6AAF08" class="el-icon-time"></i>准备关园时间: {{remark.readyClose}}
                </div>
                <div class="bottom7" style="margin-top:15px;border-bottom:1px solid #2F2F30">
                    <i style="color:#6AAF08" class="el-icon-time"></i>正式关园时间：{{remark.closeTime}}
                </div>
                <div class="bottom7" style="margin-top:15px;border-bottom:1px solid #2F2F30">
                    <i style="color:#6AAF08" class="el-icon-time"></i>闭园日：{{remark.close}}
                </div>
            </div>
        </div>
    </div>
    <div class="bottom2">
        <div class="bottom9">©Copyright 202* By <span style="color:#6AAF08">***</span> Rights Reserved.</div>
    </div>
  </div>
</template>

<script>
  import {getDataRemarkOne} from '../api/api'
  export default {
    data() {
      return{
          remark: {},
      }
    },
    methods: {
        getDataRemarkOne() {
            getDataRemarkOne().then(res => {
                if (res.code == 1000) {
                    this.remark = res.data
                }
            })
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
          } else if (name == "my") {
              this.$router.push("/my")
          } else if (name == "about") {
              this.$router.push("/about")
          }
        },
    },
    created() {
     
    },
    mounted() {
      this.getDataRemarkOne()
    }
 }
</script>

<style scoped>
@import url('../assets/css/bottom.css');
</style>