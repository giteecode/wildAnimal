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
//修改密码
export const changePassword = (params) => post("/user/changePassword",params)

//-------------------------------上传---------------------------------------
// 上传图片
export const uploadImage = (params) => post("/common/uploadImage",params)
// 上传文件
export const uploadFile = (params) => post("/common/uploadFile",params)

//-------------------------------部门---------------------------------------
// 查询部门
export const getDeptList = (params) => post('/dept/getDeptList',params)
// 新增部门
export const saveDept = (params) => post('/dept/saveDept',params)
// 根据id查询部门
export const getById = (params) => get('/dept/getById',params)
//更新部门
export const editDept = (params) => post("/dept/editDept",params)
//删除部门
export const removeDept = (params) => get("/dept/removeDept",params)

//-------------------------------菜单---------------------------------------
// 查询菜单
export const getMenuList = (params) => post("/menu/getMenuList",params)
//保存菜单
export const saveMenu = (params) => post("/menu/saveMenu",params)
//更新菜单
export const editMenu = (params) => post("/menu/editMenu",params)
//删除菜单
export const removeMenu = (params) => get("/menu/removeMenu",params)
//根据id查询菜单
export const getMenuById = (params) => get("/menu/getById",params)
//根据用户获取菜单权限
export const getMenuByUser = () => get("/menu/getMenuByUser")

//-------------------------------岗位---------------------------------------
// 查询岗位
export const getPostPage = (params) => post("/post/getPostPage",params)
//岗位列表
export const getPostList = (params) => post("/post/getPostList",params)
//保存岗位
export const savePost = (params) => post("/post/savePost",params)
//更新岗位
export const editPost = (params) => post("/post/editPost",params)
//删除岗位
export const removePost = (params) => get("/post/removePost",params)
//根据id查询岗位
export const getPostById = (params) => get("/post/getPostById",params)

//-------------------------------角色---------------------------------------
// 查询角色
export const getRolePage = (params) => post("/role/getRolePage",params)
//查询角色列表
export const getRoleList = (params) => post("/role/getRoleList",params)
//根据id获取角色
export const getRoleById = (params) => get("/role/getRoleById",params)
//保存角色
export const saveRole = (params) => post("/role/saveRole",params)
//更新角色
export const editRole = (params) => post("/role/editRole",params)
//删除角色
export const removeRole = (params) => get("/role/removeRole",params)

//-------------------------------用户---------------------------------------
// 查询用户
export const getUserPage = (params) => post("/user/getUserPage",params)
//根据id查询用户
export const getUserById = (params) => get("/user/getUserById",params)
//保存用户
export const saveUser = (params) => post("/user/saveUser",params)
//更新用户
export const editUser = (params) => post("/user/editUser",params)
//审核律师
export const toExamine = (params) => post("/user/toExamine",params)
//删除用户
export const removeUser = (params) => get("/user/removeUser",params)
//重置密码
export const resetPassword = (params) => post("/user/resetPassword",params)
//获取登陆用户信息
export const getUser = () => get("/user/getUserInfo")
//修改个人信息
export const setUserInfo = (params) => post("/user/setUserInfo",params)
//修改个人头像
export const setUserAvatar = (params) => get("/user/setUserAvatar",params)

//-------------------------------日志---------------------------------------
// 查询登陆日志
export const getLogPage = (params) => post("/loginLog/getLogPage",params)
// 删除登陆日志
export const removeLog = (params) => get("/loginLog/removeLog",params)
// 清空登陆日志
export const clearLog = () => get("/loginLog/clearLog")
// 查询操作日志
export const getOperLogPage = (params) => post("/operLog/getLogPage",params)
// 删除操作日志
export const removeOperLog = (params) => get("/operLog/removeLog",params)
// 清空操作日志
export const clearOperLog = () => get("/operLog/clearLog")

//-------------------------------轮播图---------------------------------------
//查询轮播图
export const getDataRotationPage = (params) => post("/rotation/getDataRotationPage",params)
//根据id查询轮播图
export const getDataRotationById = (params) => get("/rotation/getDataRotationById",params)
//保存轮播图
export const saveDataRotation = (params) => post("/rotation/saveDataRotation",params)
//更新轮播图
export const editDataRotation = (params) => post("/rotation/editDataRotation",params)
//删除DataRotation
export const removeDataRotation = (params) => get("/rotation/removeDataRotation",params)
//获取列表
export const getDataRotationList = () => get("/rotation/getDataRotationList")

//-------------------------------动物类型---------------------------------------
//查询动物类型
export const getDataAnimalTypePage = (params) => post("/type/getDataAnimalTypePage",params)
//根据id查询动物类型
export const getDataAnimalTypeById = (params) => get("/type/getDataAnimalTypeById",params)
//保存动物类型
export const saveDataAnimalType = (params) => post("/type/saveDataAnimalType",params)
//更新动物类型
export const editDataAnimalType = (params) => post("/type/editDataAnimalType",params)
//删除DataAnimalType
export const removeDataAnimalType = (params) => get("/type/removeDataAnimalType",params)
//获取列表
export const getDataAnimalTypeList = () => get("/type/getDataAnimalTypeList")

//-------------------------------意见建议---------------------------------------
//查询意见建议
export const getDataSuggestPage = (params) => post("/suggest/getDataSuggestPage",params)
//根据id查询意见建议
export const getDataSuggestById = (params) => get("/suggest/getDataSuggestById",params)
//保存意见建议
export const saveDataSuggest = (params) => post("/suggest/saveDataSuggest",params)
//更新意见建议
export const editDataSuggest = (params) => post("/suggest/editDataSuggest",params)
//删除DataSuggest
export const removeDataSuggest = (params) => get("/suggest/removeDataSuggest",params)

//-------------------------------动物---------------------------------------
//查询动物
export const getDataAnimalPage = (params) => post("/animal/getDataAnimalPage",params)
//根据id查询动物
export const getDataAnimalById = (params) => get("/animal/getDataAnimalById",params)
//保存动物
export const saveDataAnimal = (params) => post("/animal/saveDataAnimal",params)
//更新动物
export const editDataAnimal = (params) => post("/animal/editDataAnimal",params)
//删除DataAnimal
export const removeDataAnimal = (params) => get("/animal/removeDataAnimal",params)

//-------------------------------动物园区---------------------------------------
//查询动物园区
export const getDataParkPage = (params) => post("/park/getDataParkPage",params)
//根据id查询动物园区
export const getDataParkById = (params) => get("/park/getDataParkById",params)
//保存动物园区
export const saveDataPark = (params) => post("/park/saveDataPark",params)
//更新动物园区
export const editDataPark = (params) => post("/park/editDataPark",params)
//删除DataPark
export const removeDataPark = (params) => get("/park/removeDataPark",params)
//获取列表
export const getDataParkList = () => get("/park/getDataParkList")

//-------------------------------游览路线---------------------------------------
//查询游览路线
export const getDataRoutePage = (params) => post("/route/getDataRoutePage",params)
//根据id查询游览路线
export const getDataRouteById = (params) => get("/route/getDataRouteById",params)
//保存游览路线
export const saveDataRoute = (params) => post("/route/saveDataRoute",params)
//更新游览路线
export const editDataRoute = (params) => post("/route/editDataRoute",params)
//删除DataRoute
export const removeDataRoute = (params) => get("/route/removeDataRoute",params)

//-------------------------------展演信息---------------------------------------
//查询展演信息
export const getDataPerformPage = (params) => post("/perform/getDataPerformPage",params)
//根据id查询展演信息
export const getDataPerformById = (params) => get("/perform/getDataPerformById",params)
//保存展演信息
export const saveDataPerform = (params) => post("/perform/saveDataPerform",params)
//更新展演信息
export const editDataPerform = (params) => post("/perform/editDataPerform",params)
//删除DataPerform
export const removeDataPerform = (params) => get("/perform/removeDataPerform",params)

//-------------------------------门票---------------------------------------
//查询门票
export const getDataTicketPage = (params) => post("/ticket/getDataTicketPage",params)
//根据id查询门票
export const getDataTicketById = (params) => get("/ticket/getDataTicketById",params)
//保存门票
export const saveDataTicket = (params) => post("/ticket/saveDataTicket",params)
//更新门票
export const editDataTicket = (params) => post("/ticket/editDataTicket",params)
//删除DataTicket
export const removeDataTicket = (params) => get("/ticket/removeDataTicket",params)

//-------------------------------新闻与博客分类---------------------------------------
//查询新闻与博客分类
export const getDataBlogTypePage = (params) => post("/type/getDataBlogTypePage",params)
//根据id查询新闻与博客分类
export const getDataBlogTypeById = (params) => get("/type/getDataBlogTypeById",params)
//保存新闻与博客分类
export const saveDataBlogType = (params) => post("/type/saveDataBlogType",params)
//更新新闻与博客分类
export const editDataBlogType = (params) => post("/type/editDataBlogType",params)
//删除DataBlogType
export const removeDataBlogType = (params) => get("/type/removeDataBlogType",params)
//获取列表
export const getDataBlogTypeList = (params) => get("/type/getDataBlogTypeList",params)

//-------------------------------订单---------------------------------------
//查询订单
export const getDataOrderPage = (params) => post("/order/getDataOrderPage",params)
//根据id查询订单
export const getDataOrderById = (params) => get("/order/getDataOrderById",params)
//保存订单
export const saveDataOrder = (params) => post("/order/saveDataOrder",params)
//更新订单
export const editDataOrder = (params) => post("/order/editDataOrder",params)
//删除DataOrder
export const removeDataOrder = (params) => get("/order/removeDataOrder",params)

//-------------------------------订单预约信息---------------------------------------
//查询订单预约信息
export const getDataOrderPeoplePage = (params) => post("/people/getDataOrderPeoplePage",params)
//根据id查询订单预约信息
export const getDataOrderPeopleById = (params) => get("/people/getDataOrderPeopleById",params)
//保存订单预约信息
export const saveDataOrderPeople = (params) => post("/people/saveDataOrderPeople",params)
//更新订单预约信息
export const editDataOrderPeople = (params) => post("/people/editDataOrderPeople",params)
//删除DataOrderPeople
export const removeDataOrderPeople = (params) => get("/people/removeDataOrderPeople",params)

//-------------------------------新闻博客---------------------------------------
//查询新闻博客
export const getDataBlogPage = (params) => post("/blog/getDataBlogPage",params)
//根据id查询新闻博客
export const getDataBlogById = (params) => get("/blog/getDataBlogById",params)
//保存新闻博客
export const saveDataBlog = (params) => post("/blog/saveDataBlog",params)
//更新新闻博客
export const editDataBlog = (params) => post("/blog/editDataBlog",params)
//删除DataBlog
export const removeDataBlog = (params) => get("/blog/removeDataBlog",params)

//-------------------------------岗位---------------------------------------
//查询岗位
export const getDataPostPage = (params) => post("/post/getDataPostPage",params)
//根据id查询岗位
export const getDataPostById = (params) => get("/post/getDataPostById",params)
//保存岗位
export const saveDataPost = (params) => post("/post/saveDataPost",params)
//更新岗位
export const editDataPost = (params) => post("/post/editDataPost",params)
//删除DataPost
export const removeDataPost = (params) => get("/post/removeDataPost",params)

export const getDataPostList = () => get("/post/getDataPostList")

//-------------------------------部门---------------------------------------
//查询部门
export const getDataDepartmentPage = (params) => post("/department/getDataDepartmentPage",params)
//根据id查询部门
export const getDataDepartmentById = (params) => get("/department/getDataDepartmentById",params)
//保存部门
export const saveDataDepartment = (params) => post("/department/saveDataDepartment",params)
//更新部门
export const editDataDepartment = (params) => post("/department/editDataDepartment",params)
//删除DataDepartment
export const removeDataDepartment = (params) => get("/department/removeDataDepartment",params)

export const getDataDepartmentList = () => get("/department/getDataDepartmentList")

//-------------------------------考勤设置---------------------------------------
//查询考勤设置
export const getDataCardTimePage = (params) => post("/time/getDataCardTimePage",params)
//根据id查询考勤设置
export const getDataCardTimeById = (params) => get("/time/getDataCardTimeById",params)
//保存考勤设置
export const saveDataCardTime = (params) => post("/time/saveDataCardTime",params)
//更新考勤设置
export const editDataCardTime = (params) => post("/time/editDataCardTime",params)
//删除DataCardTime
export const removeDataCardTime = (params) => get("/time/removeDataCardTime",params)

//-------------------------------考勤---------------------------------------
//查询考勤
export const getDataCardPage = (params) => post("/card/getDataCardPage",params)
//根据id查询考勤
export const getDataCardById = (params) => get("/card/getDataCardById",params)
//保存考勤
export const saveDataCard = (params) => post("/card/saveDataCard",params)
//更新考勤
export const editDataCard = (params) => post("/card/editDataCard",params)
//删除DataCard
export const removeDataCard = (params) => get("/card/removeDataCard",params)

//-------------------------------请假---------------------------------------
//查询请假
export const getDataLeavePage = (params) => post("/leave/getDataLeavePage",params)
//根据id查询请假
export const getDataLeaveById = (params) => get("/leave/getDataLeaveById",params)
//保存请假
export const saveDataLeave = (params) => post("/leave/saveDataLeave",params)
//更新请假
export const editDataLeave = (params) => post("/leave/editDataLeave",params)
//删除DataLeave
export const removeDataLeave = (params) => get("/leave/removeDataLeave",params)

//-------------------------------园区设施维修---------------------------------------
//查询园区设施维修
export const getDataServicePage = (params) => post("/service/getDataServicePage",params)
//根据id查询园区设施维修
export const getDataServiceById = (params) => get("/service/getDataServiceById",params)
//保存园区设施维修
export const saveDataService = (params) => post("/service/saveDataService",params)
//更新园区设施维修
export const editDataService = (params) => post("/service/editDataService",params)
//删除DataService
export const removeDataService = (params) => get("/service/removeDataService",params)

//-------------------------------饲养记录---------------------------------------
//查询饲养记录
export const getDataRaisePage = (params) => post("/raise/getDataRaisePage",params)
//根据id查询饲养记录
export const getDataRaiseById = (params) => get("/raise/getDataRaiseById",params)
//保存饲养记录
export const saveDataRaise = (params) => post("/raise/saveDataRaise",params)
//更新饲养记录
export const editDataRaise = (params) => post("/raise/editDataRaise",params)
//删除DataRaise
export const removeDataRaise = (params) => get("/raise/removeDataRaise",params)
//获取动物列表
export const getDataAnimalList = () => get("/animal/getDataAnimalList")

//-------------------------------动物体检---------------------------------------
//查询动物体检
export const getDataInspectPage = (params) => post("/inspect/getDataInspectPage",params)
//根据id查询动物体检
export const getDataInspectById = (params) => get("/inspect/getDataInspectById",params)
//保存动物体检
export const saveDataInspect = (params) => post("/inspect/saveDataInspect",params)
//更新动物体检
export const editDataInspect = (params) => post("/inspect/editDataInspect",params)
//删除DataInspect
export const removeDataInspect = (params) => get("/inspect/removeDataInspect",params)

//-------------------------------诊断治疗---------------------------------------
//查询诊断治疗
export const getDataTreatmentPage = (params) => post("/treatment/getDataTreatmentPage",params)
//根据id查询诊断治疗
export const getDataTreatmentById = (params) => get("/treatment/getDataTreatmentById",params)
//保存诊断治疗
export const saveDataTreatment = (params) => post("/treatment/saveDataTreatment",params)
//更新诊断治疗
export const editDataTreatment = (params) => post("/treatment/editDataTreatment",params)
//删除DataTreatment
export const removeDataTreatment = (params) => get("/treatment/removeDataTreatment",params)

//-------------------------------行为记录---------------------------------------
//查询行为记录
export const getDataActionPage = (params) => post("/action/getDataActionPage",params)
//根据id查询行为记录
export const getDataActionById = (params) => get("/action/getDataActionById",params)
//保存行为记录
export const saveDataAction = (params) => post("/action/saveDataAction",params)
//更新行为记录
export const editDataAction = (params) => post("/action/editDataAction",params)
//删除DataAction
export const removeDataAction = (params) => get("/action/removeDataAction",params)

//-------------------------------疫苗注射---------------------------------------
//查询疫苗注射
export const getDataInjectionPage = (params) => post("/injection/getDataInjectionPage",params)
//根据id查询疫苗注射
export const getDataInjectionById = (params) => get("/injection/getDataInjectionById",params)
//保存疫苗注射
export const saveDataInjection = (params) => post("/injection/saveDataInjection",params)
//更新疫苗注射
export const editDataInjection = (params) => post("/injection/editDataInjection",params)
//删除DataInjection
export const removeDataInjection = (params) => get("/injection/removeDataInjection",params)
//获取用户角色
export const getUserRole = () => get("/role/getUserRole")
//获取诊断列表
export const getDataTreatmentList = () => get("/treatment/getDataTreatmentList")

//-------------------------------看护---------------------------------------
//查询看护
export const getDataNursePage = (params) => post("/nurse/getDataNursePage",params)
//根据id查询看护
export const getDataNurseById = (params) => get("/nurse/getDataNurseById",params)
//保存看护
export const saveDataNurse = (params) => post("/nurse/saveDataNurse",params)
//更新看护
export const editDataNurse = (params) => post("/nurse/editDataNurse",params)
//删除DataNurse
export const removeDataNurse = (params) => get("/nurse/removeDataNurse",params)
//获取首页数据
export const getManageData = () => get("/login/getManageData")

//-------------------------------系统说明---------------------------------------
//查询系统说明
export const getDataRemarkPage = (params) => post("/remark/getDataRemarkPage",params)
//根据id查询系统说明
export const getDataRemarkById = (params) => get("/remark/getDataRemarkById",params)
//保存系统说明
export const saveDataRemark = (params) => post("/remark/saveDataRemark",params)
//更新系统说明
export const editDataRemark = (params) => post("/remark/editDataRemark",params)
//删除DataRemark
export const removeDataRemark = (params) => get("/remark/removeDataRemark",params)

export const getDataCommentPage = (params) => post("/comment/getDataCommentPage",params)

export const removeDataComment = (params) => get("/comment/removeDataComment",params)

export const getOrderMoney = (params) => post("/order/getOrderMoney",params)
