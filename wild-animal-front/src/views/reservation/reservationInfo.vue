<template>
  <div class="reservationInfo">
    <top></top>
    <div class="reservationInfo1">
      <div class="reservationInfo2">
        <div class="reservationInfo3">
          <div class="infoLeft">
            <el-carousel height="450px" :interval="5000" arrow="always">
              <el-carousel-item v-for="(item,index) in ticket.image.split(',')" :key="index">
                <img class="reservationInfo5" :src="item">
              </el-carousel-item>
            </el-carousel>
            <div class="shuoming" style="background-color:#ffffff">
                <div class="reservationInfo6">{{ticket.name}}</div>
                <div class="reservationInfo10">{{ticket.price}}￥</div>
                <div class="reservationInfo7">已售<span class="reservationInfo11">{{ticket.sale}}+</span></div>
                <div class="reservationInfo8">
                  <span class="reservationInfo9">使用日期：</span>{{ticket.startTime}} - {{ticket.endTime}}
                </div>
                <div class="reservationInfo8">
                  <span class="reservationInfo9">购买须知：</span>{{ticket.butNotice}}
                </div>
                <div class="reservationInfo8">
                  <span class="reservationInfo9">使用说明：</span>{{ticket.useNotice}}
                </div>
                <div class="reservationInfo8">
                  <span class="reservationInfo9">费用说明：</span>{{ticket.moneyNotice}}
                </div>
                <div class="reservationInfo8">
                  <span class="reservationInfo9">其他说明：</span>{{ticket.otherNotice}}
                </div>
                <div class="reservationInfo8">
                  <span class="reservationInfo9">安全须知：</span>{{ticket.security}}
                </div>
            </div>
            <div class="reservationInfo12" @click="saveTicket">
                预约购票
            </div>
            <div class="blogInfo15" style="margin-bottom:15px">
                发表评论：
            </div>
            <div class="fabiao">
              <div class="blogInfo22" style="width:96%">
                <el-input type="textarea" rows="7" style="width:100%" v-model="content" placeholder="评论内容"></el-input>
              </div>
              <div class="blogInfo22" style="width:96%">
                  <el-upload
                    :file-list="fileList"
                    ref="upload"
                    :action="uploadImageUrl()"
                    accept="image/*"
                    :multiple="false"
                    :limit="9"
                    :before-upload="beforeAvatorUpload"
                    list-type="picture-card"
                    :on-preview="handlePictureCardPreview"
                    :on-exceed="handleExceed"
                    :on-success="handleAvatorSuccess"
                    :on-remove="handleRemove">
                    <i class="el-icon-plus"></i>
                  </el-upload>
                  <el-dialog :visible.sync="dialogVisible">
                    <img width="100%" :src="dialogImageUrl" alt="">
                  </el-dialog>
              </div>
            </div>
            <div class="blogInfo23" style="margin-top:10px" @click="saveDataComment">
                <i class="el-icon-position"></i>
                发布评论
            </div>
            <div class="blogInfo15">
                评论：
            </div>
            <div class="blogInfo16" style="border:1px solid #f1f1f1;margin:20px 0;border-radius:10px;background-color:#ffffff">
                <div v-if="comment.length > 0" class="blogInfo17" v-for="(item,index) in comment" :key="index">
                    <div class="blogInfo18">
                        <div class="blogInfo20">{{item.createBy}}</div>
                        <div class="blogInfo19"><i class="el-icon-time"></i>{{item.createTime}}</div>
                        <div class="blogInfo19">{{item.content}}</div>
                        <div class="reservationInfo13" v-if="item.image">
                          <el-image class="reservationInfo14" v-for="(i,e) in item.image.split(',')" :key="e"
                            :preview-src-list="[i]"
                            :src="i"> 
                          </el-image>
                        </div>
                    </div>
                </div>
                <div style="width:100%;display:flex;justify-content: center;">
                    <el-empty v-if="comment.length <= 0" description="暂无评论"></el-empty>
                </div>
            </div>
          </div>
        </div>
        <div class="reservationInfo4">
          <div class="blogInfo24" style="margin-bottom:20px">
            <div class="blogInfo25" >
                <div class="blogInfo26">其他门票 Other</div>
                <div class="blogInfo27">
                </div>
                <div class="blogInfo29" v-for="(item,index) in other" :key="index" @click="toInfo(item.id)">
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
    <el-dialog
      title="购票"
      :visible.sync="dialogVisible1"
      width="50%"
      :before-close="close">
      <span>
        <div>预约信息:</div>
        <el-date-picker style="margin-top:10px"
          v-model="useTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="选择预约日期">
        </el-date-picker>
        <el-input style="margin-top:10px" v-model="realName" placeholder="请输入预约人"></el-input>
        <el-input style="margin-top:10px" v-model="tel" placeholder="联系电话"></el-input>
        <div style="margin-top:10px">游客信息:</div>
        <div style="display:flex;margin-top:10px" v-for="(item,index) in people" :key="index">
          <el-input v-model="item.name" placeholder="请输入游客姓名"></el-input>
          <el-input style="margin-left:10px" v-model="item.idCard" placeholder="请输入游客身份证号"></el-input>
        </div>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="close">关闭</el-button>
        <el-button type="primary" @click="saveOrder">预约</el-button></el-button>
      </span>
    </el-dialog>
    <bottom></bottom>
  </div>
</template>

<script>
  import {mixin} from "../../minix/index"
  import {getDataTicketById,getOtherTicket,getDataCommentList,saveDataComment,saveDataOrder} from '../../api/api'
  import top from '@/components/top'
  import bottom from '@/components/bottom'
  export default {
    mixins: [mixin],
    data() {
      return{
        id: "",
        dialogVisible: false,
        ticket: {},
        other: [],
        comment: [],
        fileList: [],
        dialogImageUrl: '',
        dialogVisible1: false,
        content: "",
        image: "",

        useTime: "",
        realName: "",
        tel: "",
        people: [],
      }
    },
    components: {
        top,
        bottom
    },
    methods: {
      toInfo(id) {
        this.id = id
        this.getDataTicketById()
        this.getOtherTicket()
        this.getDataCommentList()
      },
      close() {
        this.dialogVisible1 = false
        this.people = []
      },
      saveOrder() {
        if (!this.useTime) {
          this.$message({
              message: '请选择预约日期',
              type: 'warning'
          });
          return
        }
        if (!this.realName) {
          this.$message({
              message: '请输入预约人',
              type: 'warning'
          });
          return
        }
        if (!this.tel) {
          this.$message({
              message: '请输入预约电话',
              type: 'warning'
          });
          return
        }
        for(let i = 0;i < this.ticket.people;i++) {
          var item = this.people[i]
          if (!item.name) {
            this.$message({
                message: '请输入游客姓名',
                type: 'warning'
            });
            return
          }
          if (!item.idCard) {
            this.$message({
                message: '请输入游客身份证号',
                type: 'warning'
            });
            return
          }
          const regex = /^[1-9]\d{5}(18|19|20|21|22)?\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}(\d|[Xx])$/;
          if (!regex.test(item.idCard)) {
            this.$message({
                message: '请输入正确的游客身份证号',
                type: 'warning'
            });
            return
          }
        }
        var param = {
          ticketId: this.id,
          useTime: this.useTime,
          state: 0,
          realName: this.realName,
          tel: this.tel,
          orderPeople: this.people
        }
        saveDataOrder(param).then(res => {
          if (res.code == 1000) {
            this.$message({
                message: '预约成功',
                type: 'success'
            });
            this.useTime = ""
            this.realName = ""
            this.tel = ""
            this.people = []
            this.dialogVisible1 = false
          } else {
            this.$message({
                message: res.message,
                type: 'warning'
            });
          }
        })
      },
      saveTicket() {
        this.dialogVisible1 = true
        for(let i = 0;i < this.ticket.people;i++) {
          var param = {
            name: "",
            idCard: "",
          }
          this.people.push(param)
        }
      },
      saveDataComment() {
        if (!this.content) {
          this.$message({
              message: '请输入评论内容',
              type: 'warning'
          });
          return
        }
        var file = []
        for(let i = 0;i < this.fileList.length;i++) {
            file.push(this.fileList[i].url)
        }
        if(file.length > 0) {
          this.image = file.join(",")
        }
        var param = {
          content: this.content,
          image: this.image
        }
        saveDataComment(param).then(res => {
          if (res.code == 1000) {
            this.$message({
                message: '评论成功',
                type: 'success'
            });
            this.content = ""
            this.fileList = []
            this.image = ""
            this.getDataCommentList()
          }
        })
      },
      handleAvatorSuccess(res) {
        let _this = this;
        if(res.code == 1000){
            _this.$message({
              type: 'success',
              message: '上传成功!'
            });
            this.fileList.push({url:this.$store.state.HOST + res.message})
        }else{
          _this.$notify.error({
            title: '错误',
            message: res.message
          });
        }
      },
      handleRemove(file, fileList) {
        this.fileList = fileList
      },
      handlePictureCardPreview(file) {
        this.dialogImageUrl = file.url;
        this.dialogVisible = true;
      },
      getDataCommentList() {
        var param = {
          ticketId: this.id
        }
        getDataCommentList().then(res => {
          if (res.code == 1000) {
            this.comment = res.data
          }
        })
      },
      getDataTicketById() {
        getDataTicketById({id: this.id}).then(res => {
          if (res.code == 1000) {
            this.ticket = res.data
          }
        })
      },
      getOtherTicket() {
        getOtherTicket({id: this.id}).then(res => {
          if (res.code == 1000) {
            this.other = res.data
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
      this.id = this.$route.query.id
      this.getDataTicketById()
      this.getOtherTicket()
      this.getDataCommentList()
    }
 }
</script>

<style scoped>
@import url('../../assets/css/blogInfo.css');
@import url('../../assets/css/reservationInfo.css');
</style>