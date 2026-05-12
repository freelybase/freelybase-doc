---
title: 文件管理
---

# 文件管理

## 上传文件

```java
File file = new File("/path/to/photo.jpg");

FBFile.upload(file, new FBCallback<FBFile>() {
    @Override
    public void onSuccess(FBFile fbFile) {
        Log.d("File", "URL: " + fbFile.url);
        Log.d("File", "路径: " + fbFile.path);
        Log.d("File", "文件名: " + fbFile.name);
    }
    @Override
    public void onFailure(FreelyBaseException e) {
        Log.e("File", "上传失败: " + e.getDetail());
    }
});
```

上传字节数组：

```java
byte[] bytes = ...;
FBFile.upload(bytes, "photo.jpg", "image/jpeg", callback);
```

上传 Android Uri（自动解析文件名和 MIME 类型）：

```java
Uri uri = data.getData();
FBFile.upload(getContentResolver(), uri, callback);
```

## 在数据对象中使用文件

```java
public class Post extends FBObject {
    public String title = "";
    public FBFile cover = null;
    public Post() { super("Post"); }
}

FBFile.upload(file, new FBCallback<FBFile>() {
    @Override
    public void onSuccess(FBFile fbFile) {
        Post post = new Post();
        post.title = "我的文章";
        post.cover = fbFile;
        post.save(new FBCallback<Post>() {
            @Override
            public void onSuccess(Post savedPost) {
                Log.d("Post", "封面URL: " + savedPost.cover.url);
            }
            @Override
            public void onFailure(FreelyBaseException e) { }
        });
    }
    @Override
    public void onFailure(FreelyBaseException e) { }
});
```

查询时访问文件：

```java
new FBQuery<>(Post.class).first(new FBCallback<Post>() {
    @Override
    public void onSuccess(Post post) {
        if (post != null && post.cover != null) {
            // 使用 Glide 加载图片
            Glide.with(context).load(post.cover.url).into(imageView);
        }
    }
    @Override
    public void onFailure(FreelyBaseException e) { }
});
```

## 从路径或 URL 构建 FBFile

```java
// 从服务端相对路径构建
FBFile fbFile = FBFile.fromPath("/uploads/data-files/xxx.jpg");
Log.d("File", "URL: " + fbFile.url);

// 从完整 URL 构建
FBFile fbFile = FBFile.fromUrl("https://your-domain.com/api/uploads/data-files/xxx.jpg");
Log.d("File", "路径: " + fbFile.path);
```
