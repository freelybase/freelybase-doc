# 介绍

FreelyBase 是一个轻量级后端数据服务平台（类似 LeanCloud、Firebase），提供数据存储、用户系统、文件管理、实时监听等能力，让你无需搭建后端即可快速开发应用。

## 核心概念

### 应用（Application）

在控制台创建应用后，会获得唯一的 `app_id`。所有应用端 API 均以此为命名空间隔离。

### 数据表（Class）

数据以表为单位组织，每张表可自定义列（字段）。系统自动为每行数据生成：

- `object_id`：10 位十六进制唯一标识
- `created_at`：创建时间
- `updated_at`：最后更新时间

### 用户（_User）

每个应用创建时自动生成 `_User` 表，包含 `username`、`password`、`email`、`mobile` 四个默认字段。

## 请求地址

```
Base URL: https://www.freelybase.com/api
```

所有应用端 API 均以 `/public/apps/{app_id}/` 为前缀。

## 鉴权

应用端请求需在 Header 中携带 Bearer Token：

```http
Authorization: Bearer <access_token>
```

Token 通过注册或登录接口获取，有效期 30 天。
