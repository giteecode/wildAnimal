import request, { post, get } from "@/utils/request";

// export function products(params) {
//     return request({
//       url: "/api/v1/products",  //接口路径
//       method: "get",  //接口方法
//       headers: { 'Content-Type': 'multipart/form-data' }, //给接口添加请求头
//       params  //接口参数
//     });
// }
//-------------------------------登陆---------------------------------------
// 登陆
export const login = (params) => post("/login",params)
//登出
export const logout = () => get("/login/logout")
//获取登陆用户信息
export const getUser = () => get("/user/getUserInfo")
//修改密码
export const changePassword = (param) => post("/user/changePassword",param)
//保存用户
export const saveUser = (params) => post("/user/saveUser",params)
//获取邮箱验证码
export const getEmailReg = (params) => get("/user/getEmailReg",params)
//忘记密码
export const forgetPassword = (params) => post("/user/forgetPassword",params)
//获取轮播图列表
export const getDataRotationList = () => get("/rotation/getDataRotationList")
//获取首页门票
export const getTicketOne = () => get("/ticket/getTicketOne")
//获取首页数据
export const getIndexData = () => get("/login/getIndexData")
//获取首页动物
export const getAnimalIndexList = () => get("/animal/getAnimalIndexList")
//获取动物类型
export const getDataAnimalTypeList = () => get("/type/getDataAnimalTypeList")
//获取动物
export const getDataAnimalPage = (param) => post("/animal/getDataAnimalPage",param) 
//获取园区列表
export const getDataParkList = () => get("/park/getDataParkList")
//获取动物详情
export const getDataAnimalById = (param) => get("/animal/getDataAnimalById",param) 
//获取其他动物
export const getDataAnimalOther = (param) => get("/animal/getDataAnimalOther",param)
//分页获取团队
export const getUserPageTeam = (param) => post("/user/getUserPageTeam",param)
//获取用户详情
export const getUserById = (param) => get("/user/getUserById",param)
//获取系统信息
export const getDataRemarkOne = () => get("/remark/getDataRemarkOne")
//分页获取门票
export const getDataTicketPage = (param) => post("/ticket/getDataTicketPage",param)
//获取门票详情
export const getDataTicketById = (param) => get("/ticket/getDataTicketById",param)
//获取其他门票
export const getOtherTicket = (param) => get("/ticket/getOtherTicket",param)
//查询评论
export const getDataCommentList = (param) => post("/comment/getDataCommentList",param)
//保存评论
export const saveDataComment = (param) => post("/comment/saveDataComment",param)
//保存意见反馈
export const saveDataSuggest = (param) => post("/suggest/saveDataSuggest",param)
//分页查询游览路线
export const getDataRoutePage = (param) => post("/route/getDataRoutePage",param)
//获取路线详情
export const getDataRouteById = (param) => get("/route/getDataRouteById",param)
//获取展演信息
export const getDataPerformPage = (param) => post("/perform/getDataPerformPage",param)
//获取展演信息
export const getDataPerformById = (param) => get("/perform/getDataPerformById",param)
//获取博客信息
export const getDataBlogPage = (param) => post("/blog/getDataBlogPage",param)
//获取博客信息
export const getDataBlogById = (param) => get('/blog/getDataBlogById',param)

export const getDataBlogTypeList = () => get("/type/getDataBlogTypeList")
//获取其他博客
export const getDataBlogOther = (param) => get("/blog/getDataBlogOther",param) 
//保存订单
export const saveDataOrder = (param) => post("/order/saveDataOrder",param)
//保存用户信息
export const editUser = (param) => post("/user/editUser",param)
//获取用户订单
export const getUserOrder = () => get("/order/getUserOrder")




