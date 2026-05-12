import comp from "E:/DABOLUO/FreelyBase/FreelyBase/docs/.vuepress/.temp/pages/sdk/java/data.html.vue"
const data = JSON.parse("{\"path\":\"/sdk/java/data.html\",\"title\":\"数据操作\",\"lang\":\"zh-CN\",\"frontmatter\":{},\"headers\":[{\"level\":2,\"title\":\"新增\",\"slug\":\"新增\",\"link\":\"#新增\",\"children\":[]},{\"level\":2,\"title\":\"更新\",\"slug\":\"更新\",\"link\":\"#更新\",\"children\":[]},{\"level\":2,\"title\":\"删除\",\"slug\":\"删除\",\"link\":\"#删除\",\"children\":[]},{\"level\":2,\"title\":\"刷新\",\"slug\":\"刷新\",\"link\":\"#刷新\",\"children\":[]}],\"git\":{\"createdTime\":1776335855000,\"updatedTime\":1776335855000,\"contributors\":[{\"name\":\"大菠萝\",\"email\":\"daboluo719@gmail.com\",\"commits\":1}]},\"filePathRelative\":\"sdk/java/data.md\"}")
export { comp, data }

if (import.meta.webpackHot) {
  import.meta.webpackHot.accept()
  if (__VUE_HMR_RUNTIME__.updatePageData) {
    __VUE_HMR_RUNTIME__.updatePageData(data)
  }
}

if (import.meta.hot) {
  import.meta.hot.accept(({ data }) => {
    __VUE_HMR_RUNTIME__.updatePageData(data)
  })
}
