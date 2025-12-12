<template>
  <div class="blogInfo">
    <top></top>
    <div class="blogInfo3">
        <div class="blogInfo4">
            <div class="blogInfo5">
                <el-carousel height="500px">
                    <el-carousel-item v-for="(item,index) in perform.image.split(',')" :key="index">
                        <img style="width:100%;height:100%;object-fit: cover;" :src="item">
                    </el-carousel-item>
                </el-carousel>
                <div class="blogInfo7">
                    <div class="blogInfo8" @click="copyUrl">
                        <i style="color:#6FAF08" class="el-icon-share"></i>分享
                    </div>
                </div>
                <div class="blogInfo9">
                    {{perform.title}}
                </div>
                <div class="blogInfo10" v-html="perform.content">
                </div>
            </div>
            <div class="blogInfo6">
                <div class="blogInfo24" style="margin-bottom:20px">
                    <div class="blogInfo25" >
                        <div class="blogInfo26">门票 Ticket</div>
                        <div class="blogInfo27">
                        </div>
                        <div class="blogInfo29" v-for="(item,index) in ticket" :key="index" @click="toTicketInfo(item.id)">
                            <img :src="item.image.split(',')[0]">
                            <div class="blogInfo30">
                                <div class="blogInfo31">
                                    {{item.name}}
                                </div>
                                <div class="blogInfo32">
                                    <i class="el-icon-s-ticket"></i><i>{{item.price}}￥</i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <bottom></bottom>
  </div>
</template>

<script>
  import {getDataPerformById,getOtherTicket} from '../../api/api'
  import top from '@/components/top'
  import bottom from '@/components/bottom'
  export default {
    data() {
      return{
        id: "",
        perform: {},
        ticket: [],
      }
    },
    components: {
        top,
        bottom
    },
    methods: {
        toTicketInfo(id) {
            this.$router.push("/reservationInfo?id=" + id)
        },
        getOtherTicket() {
            getOtherTicket({id: ""}).then(res => {
            if (res.code == 1000) {
                this.ticket = res.data
            }
            })
        },
        getDataPerformById() {
            getDataPerformById({id: this.id}).then(res => {
                if (res.code == 1000) {
                    this.perform = res.data
                }
            })
        },
        copyUrl() {
            const url = window.location.href; // 获取当前页面的URL
            navigator.clipboard.writeText(url).then(() => {
                this.$message({
                  type: 'success',
                  message: '当前页面链接复制成功'
                });
            }).catch(err => {
                console.error('复制链接失败', err);
            });
        }
    },
    created() {
     
    },
    mounted() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      this.id = this.$route.query.id
      this.getDataPerformById()
      this.getOtherTicket()
    }
 }
</script>

<style scoped>
@import url('../../assets/css/blogInfo.css');
::v-deep img {
    max-width: 100% !important;
}
</style>