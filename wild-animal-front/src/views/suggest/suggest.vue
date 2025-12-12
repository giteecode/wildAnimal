<template>
  <div class="suggest">
    <top></top>
    <div class="suggest1">
        <div class="suggest2">
            <div class="suggest3">
                <div class="suggest4">有问题吗？在这里留下您宝贵的意见和反馈</div>
            </div>
            <div class="suggest5">
                <div class="suggest6">
                    <div class="suggest7">
                        <el-input class="paperview-input-text" v-model="name" placeholder="姓名(化名亦可)"></el-input>
                    </div>
                    <div class="suggest7">
                        <el-input class="paperview-input-text" v-model="email" placeholder="邮箱"></el-input>
                    </div>
                </div>
                <div class="suggest6">
                    <div class="suggest7">
                        <el-input class="paperview-input-text" v-model="tel" placeholder="联系电话"></el-input>
                    </div>
                    <div class="suggest7">
                        <el-input class="paperview-input-text" v-model="suggest" placeholder="意见或建议"></el-input>
                    </div>
                </div>
                <div class="suggest6">
                    <div class="suggest8">
                        <el-input rows="6" type="textarea" class="paperview-input-text" v-model="content" placeholder="详细说明"></el-input>
                    </div>
                </div>
                <div class="suggest9">
                    <div class="suggest10" @click="saveDataSuggest">
                        提 交
                    </div>
                </div>
            </div>
        </div>
    </div>
    <bottom></bottom>
  </div>
</template>

<script>
  import {saveDataSuggest} from '../../api/api'
  import top from '@/components/top'
  import bottom from '@/components/bottom'
  export default {
    data() {
      return{
        name: "",
        email: "",
        tel: "",
        suggest: "",
        content: "",
      }
    },
    components: {
        top,
        bottom
    },
    methods: {
        saveDataSuggest() {
          if (!this.name) {
            this.$message({
                message: '请输入名字',
                type: 'warning'
            });
            return
          }
          if (!this.email) {
            this.$message({
                message: '请输入邮箱',
                type: 'warning'
            });
            return
          }
          if (!this.tel) {
            this.$message({
                message: '请输入联系方式',
                type: 'warning'
            });
            return
          }
          if (!this.suggest) {
            this.$message({
                message: '请输入意见建议',
                type: 'warning'
            });
            return
          }
          var param = {
            name: this.name,
            email: this.email,
            tel: this.tel,
            suggest: this.suggest,
            content: this.content,
          }
          saveDataSuggest(param).then(res => {
              if (res.code == 1000) {
                this.$message({
                    message: '提交成功',
                    type: 'success'
                });
                this.name = ""
                this.email = ""
                this.tel = ""
                this.suggest = ""
                this.content = ""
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
    }
 }
</script>

<style scoped>
@import url('../../assets/css/suggest.css');
.paperview-input-text>>>.el-input__inner {
  -webkit-appearance: none;
  background-color: #FAF7F3;
  background-image: none;
  border-radius: 4px;
  border: 0px;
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