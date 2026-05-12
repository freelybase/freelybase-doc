---
title: 快速开始
---

# 快速开始

## 安装

在项目的 `settings.gradle` 中添加 Maven 仓库：

```gradle
dependencyResolutionManagement {
    repositories {
        google()
        mavenCentral()
        maven { url 'https://jitpack.io' }
    }
}
```

在 app 模块的 `build.gradle` 中添加依赖：

```gradle
dependencies {
    implementation 'com.github.freelybase:freelybase-android-sdk:1.0.0'
}
```

## 初始化

注册 [FreelyBase 控制台](https://www.freelybase.com) 账号，创建应用后获取 App Key。

在 Application 类中初始化 SDK：

```java
public class MyApp extends Application {
    @Override
    public void onCreate() {
        super.onCreate();
        FreelyBase.initialize(this, "your_app_key");
    }
}
```

在 `AndroidManifest.xml` 中注册 Application：

```xml
<application
    android:name=".MyApp"
    ...>
</application>
```

## 新增数据

定义数据类：

```java
public class Post extends FBObject {
    public String title = "";
    public String content = "";
    public int viewCount = 0;
    public boolean isPublished = true;
    public List<String> tags = new ArrayList<>();

    public Post() { super("Post"); }
}
```

保存数据：

```java
Post post = new Post();
post.title = "我的第一篇文章";
post.content = "这是文章内容";
post.tags = Arrays.asList("Android", "Java");

post.save(new FBCallback<Post>() {
    @Override
    public void onSuccess(Post savedPost) {
        Log.d("Post", "保存成功，ID: " + savedPost.objectId);
    }
    @Override
    public void onFailure(FreelyBaseException e) {
        Log.e("Post", "保存失败: " + e.getDetail());
    }
});
```

## 获取数据

```java
Post post = new Post();
post.objectId = "your_object_id";

post.fetch(new FBCallback<Post>() {
    @Override
    public void onSuccess(Post fetchedPost) {
        Log.d("Post", "标题: " + fetchedPost.title);
    }
    @Override
    public void onFailure(FreelyBaseException e) { }
});
```

## 修改数据

```java
Post post = new Post();
post.objectId = "your_object_id";
post.title = "修改后的标题";

post.update(new FBCallback<Post>() {
    @Override
    public void onSuccess(Post updatedPost) {
        Log.d("Post", "更新成功");
    }
    @Override
    public void onFailure(FreelyBaseException e) { }
});
```

## 删除数据

```java
Post post = new Post();
post.objectId = "your_object_id";

post.delete(new FBCallback<Void>() {
    @Override
    public void onSuccess(Void v) {
        Log.d("Post", "删除成功");
    }
    @Override
    public void onFailure(FreelyBaseException e) { }
});
```

## 错误处理

所有操作失败时回调 `onFailure`，通过 `getStatusCode()` 和 `getDetail()` 获取错误信息：

```java
post.save(new FBCallback<Post>() {
    @Override
    public void onSuccess(Post savedPost) { }

    @Override
    public void onFailure(FreelyBaseException e) {
        Log.e("Post", "[" + e.getStatusCode() + "] " + e.getDetail());
    }
});
```
