# 文件管理

## 上传文件

上传本地文件：

```kotlin
val file = File("/path/to/photo.jpg")

FBFile.upload(file)
    .onSuccess { fbFile ->
        Log.d("File", "上传成功")
        Log.d("File", "路径: ${fbFile.path}")
        Log.d("File", "URL: ${fbFile.url}")
        Log.d("File", "文件名: ${fbFile.name}")
    }
    .onFailure { error ->
        Log.e("File", "上传失败: ${error.detail}")
    }
```

上传字节数组：

```kotlin
val bytes = byteArrayOf(/* ... */)

FBFile.upload(bytes, "photo.jpg", "image/jpeg")
    .onSuccess { fbFile ->
        Log.d("File", "上传成功: ${fbFile.url}")
    }
```

上传 InputStream：

```kotlin
val inputStream = contentResolver.openInputStream(uri)

FBFile.upload(inputStream!!, "photo.jpg", "image/jpeg")
    .onSuccess { fbFile ->
        Log.d("File", "上传成功: ${fbFile.url}")
    }
```

上传 Android Uri（自动解析文件名和 MIME 类型）：

```kotlin
// 从相册选择图片后
val uri: Uri = data.data!!

FBFile.upload(contentResolver, uri)
    .onSuccess { fbFile ->
        Log.d("File", "上传成功: ${fbFile.url}")
    }
```

## 在数据对象中使用文件

定义包含文件字段的数据类：

```kotlin
class Post : FBObject("Post") {
    var title: String = ""
    var cover: FBFile? = null  // 封面图片
}
```

上传文件并保存到数据对象：

```kotlin
val file = File("/path/to/cover.jpg")

FBFile.upload(file)
    .onSuccess { fbFile ->
        // 创建文章并设置封面
        val post = Post().apply {
            title = "我的文章"
            cover = fbFile
        }
        
        post.save<Post>()
            .onSuccess { savedPost ->
                Log.d("Post", "文章保存成功")
                Log.d("Post", "封面URL: ${savedPost.cover?.url}")
            }
    }
```

查询并显示文件：

```kotlin
FBQuery<Post>()
    .first()
    .onSuccess { post ->
        if (post != null && post.cover != null) {
            // 使用 Glide 或其他图片加载库加载图片
            Glide.with(this)
                .load(post.cover!!.url)
                .into(imageView)
        }
    }
```

## 从已有路径构建 FBFile

```kotlin
// 从数据库读取的路径字符串
val path = "/uploads/data-files/xxx.jpg"
val fbFile = FBFile.fromPath(path)

Log.d("File", "URL: ${fbFile.url}")
Log.d("File", "文件名: ${fbFile.name}")
```

从完整 URL 构建：

```kotlin
val url = "https://www.freelybase.com/api/uploads/data-files/xxx.jpg"
val fbFile = FBFile.fromUrl(url)

Log.d("File", "路径: ${fbFile.path}")
```

## 文件访问权限

文件上传后默认是公开访问的，可以通过完整 URL 直接访问。如需设置访问权限，请在控制台的「文件管理」中配置。
