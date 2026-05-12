---
title: 数据操作
---

# 数据操作

## 定义数据模型

```typescript
import { FBObject, FBFile, FBGeoPoint } from 'freelybase';

class Post extends FBObject {
  static tableName = 'Post';
  title: string = '';
  content: string = '';
  viewCount: number = 0;
  isPublished: boolean = true;
  tags: string[] = [];
  cover: FBFile | null = null;
  location: FBGeoPoint | null = null;
}
```

## 新增数据

```typescript
const post = new Post();
post.title = '我的文章';
post.content = '文章内容';
post.tags = ['Node.js', '后端'];
await post.save();
console.log(post.objectId);
```

## 获取数据

```typescript
const post = new Post();
post.objectId = 'your_object_id';
await post.fetch();
console.log(post.title);
```

## 修改数据

```typescript
const post = new Post();
post.objectId = 'your_object_id';
post.title = '新标题';
await post.update();
```

## 删除数据

```typescript
const post = new Post();
post.objectId = 'your_object_id';
await post.delete();
```
