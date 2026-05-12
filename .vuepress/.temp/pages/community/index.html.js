import comp from "E:/DABOLUO/FreelyBase/FreelyBase/docs/.vuepress/.temp/pages/community/index.html.vue"
const data = JSON.parse("{\"path\":\"/community/\",\"title\":\"社区\",\"lang\":\"zh-CN\",\"frontmatter\":{\"title\":\"社区\",\"sidebar\":false},\"headers\":[],\"git\":{\"createdTime\":null,\"updatedTime\":null,\"contributors\":[]},\"filePathRelative\":\"community/index.md\"}")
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
