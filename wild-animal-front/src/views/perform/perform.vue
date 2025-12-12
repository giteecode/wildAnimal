<template>
  <div class="route">
    <top></top>
    
    <div class="route1">
      <div class="index27">
          <div class="index28" style="font-family: '黑体';">展演预告 Perform</div>
          <div class="index29" style="font-family: '黑体';">动物的展演预告</div>
      </div>
      <div class="route2">
        <div class="route4">
          <div v-if="tableData.length > 0" class="route6" v-for="(item,index) in tableData">
            <div class="route7">
              <div class="route8">
                <div>{{index + 1}}</div>
                <div>ASC</div>
              </div>
              <img :src="item.image.split(',')[0]">
            </div>
            <div class="route9">
              {{item.title}} - {{item.startTime}}
            </div>
            <div class="route10">
              {{item.introduce}}
            </div>
            <div class="route11" @click="toInfo(item.id)">
              查看更多
            </div>
          </div>
          <div style="width:100%;display:flex;justify-content: center;">
              <el-empty v-if="tableData.length <= 0" description="暂无数据"></el-empty>
          </div>
          <div class="route12">
            <el-pagination
              background
              :page-size="pageSize"
              :current-page="pageNumber"
              @current-change="handleCurrentChange"
              :total="total">
            </el-pagination>
          </div>
        </div>
        <div class="route3">
          <div class="route5">
            <el-input class="paperview-input-text" v-model="keyword" placeholder="请输入展演内容"></el-input>
            <i style="color:#FFFFFF;margin-bottom:20px" class="el-icon-search" @click="getDataPerformPage"></i>
          </div>
          <div class="blogInfo24" style="margin-bottom:20px;margin-top:20px">
            <div class="blogInfo25" >
                <div class="blogInfo26">门票 Ticket</div>
                <div class="blogInfo27">
                </div>
                <div class="blogInfo29" v-for="(item,index) in ticket" :key="index">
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
  import {getDataPerformPage,getOtherTicket} from '../../api/api'
  import top from '@/components/top'
  import bottom from '@/components/bottom'
  export default {
    data() {
      return{
        keyword:"",
        pageNumber: 1,
        pageSize:8,
        total: 0,
        tableData: [],
        ticket: [],
      }
    },
    components: {
        top,
        bottom
    },
    methods: {
      toInfo(id) {
        this.$router.push("performInfo?id=" + id)
      },
      getOtherTicket() {
        getOtherTicket({id: ""}).then(res => {
          if (res.code == 1000) {
            this.ticket = res.data
          }
        })
      },
      handleCurrentChange(val) {
        this.pageNumber = val
        this.getDataPerformPage()
      },
      getDataPerformPage() {
        var param = {
          pageSize: this.pageSize,
          pageNumber: this.pageNumber,
          content: this.keyword,
        }
        getDataPerformPage(param).then(res => {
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
      this.getDataPerformPage()
      this.getOtherTicket()
    }
 }
</script>

<style scoped>
@import url('../../assets/css/blogInfo.css');
@import url('../../assets/css/route.css');
.paperview-input-text>>>.el-input__inner {
  -webkit-appearance: none;
  background-color: #F7BF39;
  background-image: none;
  border-radius: 4px;
  border: 0px;
  color: #ffffff;
  width: 100%;
  font-family: '黑体';
}
.paperview-input-text>>>.el-textarea__inner {
  -webkit-appearance: none;
  background-color: #FAF7F3;
  background-image: none;
  border-radius: 4px;
  border: 0px;
  width: 100%;
  font-family: '黑体';
}
</style>