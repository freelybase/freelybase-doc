---
title: 快速开始
---

# 快速开始

## 安装

```bash
npm install freelybase
```

如需使用实时监听功能，`ws` 已作为依赖自动安装，无需额外操作。

## 初始化

注册 [FreelyBase 控制台](https://www.freelybase.com) 账号，创建应用后获取 App Key。

```typescript
import { FreelyBase, FBObject, FBQuery, FBUser, FBFile, FBGeoPoint, FBAI } from 'freelybase';

FreelyBase.initialize({ appKey: 'your_app_key' });
```

## 新增数据

定义数据模型：

```typescript
class Post extends FBObject {
  static tableName = 'Post';
  title: string = '';
  content: string = '';
  viewCount: number = 0;
  isPublished: boolean = true;
  tags: string[] = [];
}
```

保存数据：

```typescript
const post = new Post();
post.title = '我的第一篇文章';
post.content = '这是文章内容';
post.tags = ['Node.js', '后端'];
await post.save();
console.log(post.objectId); // 保存成功后自动填充 objectId
```

## 获取数据

```typescript
const post = new Post();
post.objectId = 'your_object_id';
await post.fetch();
console.log(post.title);
```

## 查询数据

```typescript
const posts = await new FBQuery(Post).find();
for (const post of posts) {
  console.log(post.title);
}
```

## 修改数据

```typescript
const post = new Post();
post.objectId = 'your_object_id';
post.title = '修改后的标题';
await post.update();
```

## 删除数据

```typescript
const post = new Post();
post.objectId = 'your_object_id';
await post.delete();
```

## 错误处理

```typescript
import { FreelyBaseException } from 'freelybase';

try {
  await post.save();
} catch (e) {
  if (e instanceof FreelyBaseException) {
    console.log(e.statusCode); // HTTP 状态码或业务错误码
    console.log(e.detail);     // 错误详情
  }
}
```
