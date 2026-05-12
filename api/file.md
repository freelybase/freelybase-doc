# 文件管理

## 上传文件

```http
POST /public/apps/{app_id}/files
Authorization: Bearer <access_token>
Content-Type: multipart/form-data

file: <binary>
```

**响应**
```json
{ "path": "/uploads/data-files/abc123def456.jpg" }
```

## 访问文件

```
https://www.freelybase.com/api/uploads/data-files/abc123def456.jpg
```

## 存入数据字段

上传后将 `path` 存入数据对象的 File 类型字段：

```json
{
  "data": {
    "title": "My Post",
    "image": "/uploads/data-files/abc123.jpg"
  }
}
```

## Android SDK 用法

```kotlin
// 上传本地文件
val file = FBFile.upload(localFile)

// 上传 Uri（系统文件选择器）
val file = FBFile.upload(contentResolver, uri)

// 上传字节数组
val file = FBFile.upload(bytes, "photo.jpg", "image/jpeg")

// 存入数据对象
class Post : FBObject("Post") {
    var image: FBFile? = null
}

post.image = FBFile.upload(contentResolver, uri)
post.save()

// 查询后获取 URL
val post = FBQuery<Post>().getObject(id)
println(post.image?.url)   // https://www.freelybase.com/api/uploads/...
println(post.image?.name)  // 文件名
println(post.image?.path)  // /uploads/data-files/...
```
