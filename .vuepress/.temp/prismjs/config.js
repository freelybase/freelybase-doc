import "E:/FreelyBase/FreelyBase/docs/node_modules/vuepress-theme-reco/node_modules/@vuepress/highlighter-helper/lib/client/styles/base.css"
import "E:/FreelyBase/FreelyBase/docs/node_modules/vuepress-theme-reco/node_modules/@vuepress/plugin-prismjs/lib/client/styles/nord.css"
import "E:/FreelyBase/FreelyBase/docs/node_modules/vuepress-theme-reco/node_modules/@vuepress/highlighter-helper/lib/client/styles/line-numbers.css"
import "E:/FreelyBase/FreelyBase/docs/node_modules/vuepress-theme-reco/node_modules/@vuepress/highlighter-helper/lib/client/styles/notation-highlight.css"
import "E:/FreelyBase/FreelyBase/docs/node_modules/vuepress-theme-reco/node_modules/@vuepress/highlighter-helper/lib/client/styles/collapsed-lines.css"
import { setupCollapsedLines } from "E:/FreelyBase/FreelyBase/docs/node_modules/vuepress-theme-reco/node_modules/@vuepress/highlighter-helper/lib/client/composables/collapsedLines.js"

export default {
  setup() {
    setupCollapsedLines()
  }
}
