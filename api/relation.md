# 数据关联

## Pointer（一对一 / 多对一）

Pointer 字段存储目标行的 `object_id`。

**写入**
```json
{ "data": { "title": "My Post", "author": "a1b2c3d4e5" } }
```

**查询时展开**

通过 `include` 参数内联展开，返回完整对象：

```http
GET /public/apps/{app_id}/classes/Post/abc?include=author
```

**响应**
```json
{
  "object_id": "abc",
  "data": {
    "title": "My Post",
    "author": {
      "object_id": "a1b2c3d4e5",
      "username": "john",
      "email": "john@example.com"
    }
  }
}
```

## Relation（多对多）

Relation 字段存储为 `object_id` 数组。

**写入**
```json
{ "data": { "title": "My Post", "likes": ["uid001", "uid002"] } }
```

**查询时展开**

```http
POST /public/apps/{app_id}/classes/Post/query
Content-Type: application/json

{ "include": ["likes"], "limit": 10 }
```

**响应**
```json
{
  "results": [{
    "object_id": "abc",
    "data": {
      "title": "My Post",
      "likes": [
        { "object_id": "uid001", "username": "alice" },
        { "object_id": "uid002", "username": "bob" }
      ]
    }
  }]
}
```

## Android SDK 用法

```kotlin
// Pointer
class Post : FBObject("Post") {
    @Pointer
    var author: AppUser? = null
}

// 保存
post.author = currentUser
post.save()

// 查询并展开
val post = FBQuery<Post>().include("author").getObject(id)
println(post.author?.username)

// Relation
class Post : FBObject("Post") {
    @Relation
    var likes: MutableList<AppUser> = mutableListOf()
}

// 添加关联
post.likes.add(currentUser)
post.update()

// 查询并展开
val posts = FBQuery<Post>().include("author", "likes").find()
println(posts[0].likes.size)
```
