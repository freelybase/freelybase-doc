---
home: true
modules:
  - BannerBrand
  - MdContent
  - Features
  - Footer

bannerBrand:
  heroTitle: FreelyBase
  title: 轻量级后端数据服务平台
  description: 让你专注于业务逻辑，告别繁琐的后端搭建
  tagline: 开箱即用 · 多端 SDK · 实时推送
  buttons:
    - { text: 快速开始, link: /guide/quickstart, type: primary }
    - { text: REST API, link: /api/auth }

features:
  - title: 数据存储
    details: 灵活的表结构，支持 String、Number、Boolean、Date、File、Array、Object、Pointer、Relation 等多种类型
    icon: database
  - title: 用户系统
    details: 内置 _User 表，支持邮箱 / 手机号注册登录，JWT 鉴权，开箱即用
    icon: user
  - title: 实时监听
    details: 基于 WebSocket 的数据实时推送，无需轮询，毫秒级响应
    icon: lightning
  - title: 文件管理
    details: 支持任意文件上传，自动生成访问 URL，与数据对象无缝关联
    icon: document
  - title: 消息服务
    details: 内置邮件验证码和短信验证码服务，快速接入用户认证流程
    icon: email
  - title: 请求加密
    details: RSA-OAEP + AES-256-GCM 混合加密，全程保护数据传输安全
    icon: lock

footer:
  startYear: 2024
  record: FreelyBase
  recordLink: https://www.freelybase.com
  icpRecord: ''
---
