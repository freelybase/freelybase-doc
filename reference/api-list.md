# API 速查表

## 用户系统

| 方法 | 路径 | 说明 |
|------|------|------|
| `POST` | `/public/apps/{app_id}/auth/password/send-code` | 发送邮箱验证码 |
| `POST` | `/public/apps/{app_id}/auth/register` | 邮箱注册 |
| `POST` | `/public/apps/{app_id}/auth/sms/send-code` | 发送短信验证码 |
| `POST` | `/public/apps/{app_id}/auth/sms/register` | 手机号注册 |
| `POST` | `/public/apps/{app_id}/auth/login` | 账号密码登录 |
| `POST` | `/public/apps/{app_id}/auth/login/email-code` | 邮箱验证码登录 |
| `POST` | `/public/apps/{app_id}/auth/sms/login` | 手机号验证码登录 |
| `GET` | `/public/apps/{app_id}/auth/me` | 获取当前用户 |
| `PUT` | `/public/apps/{app_id}/auth/me` | 修改用户信息 |
| `PUT` | `/public/apps/{app_id}/auth/password` | 修改密码 |
| `POST` | `/public/apps/{app_id}/auth/password/reset` | 重置密码 |

## 数据操作

| 方法 | 路径 | 说明 |
|------|------|------|
| `POST` | `/public/apps/{app_id}/classes/{table}` | 新增数据 |
| `GET` | `/public/apps/{app_id}/classes/{table}/{objectId}` | 获取单条 |
| `POST` | `/public/apps/{app_id}/classes/{table}/query` | 查询数据 |
| `PUT` | `/public/apps/{app_id}/classes/{table}/{objectId}` | 更新数据 |
| `DELETE` | `/public/apps/{app_id}/classes/{table}/{objectId}` | 删除数据 |

## 文件 / 加密 / 其他

| 方法 | 路径 | 说明 |
|------|------|------|
| `POST` | `/public/apps/{app_id}/files` | 上传文件 |
| `GET` | `/public/server-time` | 获取服务器时间 |
| `GET` | `/crypto/public-key` | 获取 RSA 公钥 |

## 消息服务

| 方法 | 路径 | 说明 |
|------|------|------|
| `POST` | `/apps/{app_id}/email-codes/send` | 发送邮件验证码 |
| `POST` | `/apps/{app_id}/email-codes/verify` | 验证邮件验证码 |
| `GET` | `/apps/{app_id}/email-codes/quota` | 查询邮件配额 |
| `POST` | `/apps/{app_id}/sms-codes/send` | 发送短信验证码 |
| `POST` | `/apps/{app_id}/sms-codes/verify` | 验证短信验证码 |
| `GET` | `/apps/{app_id}/sms-codes/quota` | 查询短信配额 |

## 实时监听

| 协议 | 路径 | 说明 |
|------|------|------|
| `WebSocket` | `/ws/apps/{app_id}/tables?token=<token>` | 数据实时推送 |
