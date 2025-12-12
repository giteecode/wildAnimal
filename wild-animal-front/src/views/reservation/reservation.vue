<template>
  <div class="reservation">
    <top></top>
    <div class="reservation1">
      <div class="reservation2">
        <div class="reservation3">
          <div v-if="tableData.length > 0" class="reservation4" v-for="(item,index) in tableData" :key="index">
            <div class="reservation5">
              <img v-if="index%3 == 1" src="../../assets/image/ertong.png">
              <img v-if="index%3 == 2" src="../../assets/image/chengren.png">
              <img v-if="index%3 == 0" src="../../assets/image/zuhe.png">
            </div>
            <div class="reservation6">{{item.name}}</div>
            <div class="reservation7">{{item.people}}</div>
            <div class="reservation8">
              {{item.price}}￥
            </div>
            <div class="reservation9">
            </div>
            <div class="reservation10">
              {{item.introduce}}
            </div>
            <div class="reservation11" @click="toInfo(item.id)">
              预约购票
            </div>
          </div>
          <div style="width:100%;display:flex;justify-content: center;">
              <el-empty v-if="tableData.length <= 0" description="暂无数据"></el-empty>
          </div>
        </div>
        <div class="reservation12">
            <el-pagination
              background
              :page-size="pageSize"
              :current-page="pageNumber"
              @current-change="handleCurrentChange"
              :total="total">
            </el-pagination>
        </div>
      </div>
    </div>
    <bottom></bottom>
  </div>
</template>

<script>
  import {getDataTicketPage} from '../../api/api'
  import top from '@/components/top'
  import bottom from '@/components/bottom'
  export default {
    data() {
      return{
        pageSize: 6,
        pageNumber: 1,
        total: 0,
        tableData: []
      }
    },
    components: {
        top,
        bottom
    },
    methods: {
      toInfo(id) {
        console.log(id)
        this.$router.push("/reservationInfo?id=" + id)
      },
      handleCurrentChange(val) {
        this.pageNumber = val
        this.getDataTicketPage()
      },
      getDataTicketPage() {
        var param = {
          pageSize: this.pageSize,
          pageNumber: this.pageNumber
        }
        getDataTicketPage(param).then(res => {
          if(res.code == 1000) {
            this.tableData = res.data.records
            this.total = res.data.total
          } else {
            this.$notify.error({
              title: '错误',
              message: res.message
            });
          }
        })
      }
    },
    created() {
     
    },
    mounted() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      this.getDataTicketPage()
    }
 }
</script>

<style scoped>
@import url('../../assets/css/reservation.css');
</style>