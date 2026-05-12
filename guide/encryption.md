# 请求加密

平台支持对请求体进行混合加密传输，协议为 **RSA-OAEP + AES-256-GCM**。

::: tip
Android SDK 和前端 SDK 已内置自动加密，无需手动处理。
:::

## 加密流程

1. `GET /crypto/public-key` 获取服务端 RSA 公钥（可缓存）
2. 客户端生成随机 AES-256 密钥和 12 字节 IV
3. 用 AES-256-GCM 加密请求 JSON，AAD = `"METHOD:path"`
4. 用 RSA-OAEP-SHA256 加密 AES 密钥
5. 发送 envelope，携带 Header `x-enc: 1`

## 请求格式

```http
POST /public/apps/{app_id}/auth/register
Content-Type: application/json
x-enc: 1

{
  "ek": "<RSA加密后的AES密钥，base64>",
  "iv": "<12字节IV，base64>",
  "ct": "<AES-GCM密文，base64>"
}
```

## 响应格式

服务端用同一 AES 密钥加密响应，AAD = `"METHOD:path:resp"`：

```json
{ "iv": "...", "ct": "..." }
```

响应 Header 包含 `x-enc: 1`。

## 豁免接口

以下接口不参与加密：

- `GET /crypto/public-key`
- `POST /token`
- 所有文件上传接口（`multipart/form-data`）
