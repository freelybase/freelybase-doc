---
title: 文件管理
---

# 文件管理

## 上传文件

```typescript
import { FBFile } from 'freelybase';

const fbFile = await FBFile.upload('./photo.jpg');
console.log(fbFile.url);   // 完整访问 URL
console.log(fbFile.name);  // 文件名
console.log(fbFile.path);  // 服务端相对路径
```

上传 Buffer：

```typescript
import * as fs from 'fs';

const buffer = fs.readFileSync('./photo.jpg');
const fbFile = await FBFile.uploadBuffer(buffer, 'photo.jpg', 'image/jpeg');
console.log(fbFile.url);
```

## 在数据对象中使用文件

```typescript
class Post extends FBObject {
  static tableName = 'Post';
  title: string = '';
  cover: FBFile | null = null;
}

const fbFile = await FBFile.upload('./cover.jpg');
const post = new Post();
post.title = '我的文章';
post.cover = fbFile;
await post.save();
console.log(post.cover?.url);
```

查询时访问文件：

```typescript
const post = await new FBQuery(Post).first();
if (post?.cover) {
  console.log(post.cover.url);
}
```

## 从路径或 URL 构建 FBFile

```typescript
// 从服务端相对路径构建
const fbFile = FBFile.fromPath('/uploads/data-files/xxx.jpg');
console.log(fbFile.url);

// 从完整 URL 构建
const fbFile = FBFile.fromUrl('https://your-domain.com/api/uploads/data-files/xxx.jpg');
console.log(fbFile.path);
```
