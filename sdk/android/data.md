---
title: 数据操作
---

# 数据操作

## 定义数据模型

```java
import io.freelybase.android.FBObject;
import io.freelybase.android.FBFile;
import io.freelybase.android.FBGeoPoint;

public class Post extends FBObject {
    public String title = "";
    public String content = "";
    public int viewCount = 0;
    public boolean isPublished = true;
    public List<String> tags = new ArrayList<>();
    public FBFile cover = null;
    public FBGeoPoint location = null;

    public Post() { super("Post"); }
}
```

## 新增数据

```java
Post post = new Post();
post.title = "我的文章";
post.content = "文章内容";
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
post.title = "新标题";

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
