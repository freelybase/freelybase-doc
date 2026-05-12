---
title: 数据关联
---

# 数据关联

## 一对一关联（Pointer）

```typescript
class AppUser extends FBUser {
  static tableName = '_User';
  nickname: string = '';
}

class Post extends FBObject {
  static tableName = 'Post';
  title: string = '';
  author: AppUser | null = null; // Pointer
}
```

保存关联：

```typescript
// 方式 1：使用完整对象
const author = await FBUser.currentUser(AppUser);
const post = new Post();
post.title = '我的文章';
post.author = author;
await post.save();

// 方式 2：只设置 objectId
const author = new AppUser();
author.objectId = 'user_object_id';
const post = new Post();
post.title = '我的文章';
post.author = author;
await post.save();
```

查询时展开关联字段：

```typescript
const posts = await new FBQuery(Post).include('author').find();
for (const post of posts) {
  console.log(post.author?.nickname);
}
```

## 多对多关联（Relation）

```typescript
class Course extends FBObject {
  static tableName = 'Course';
  name: string = '';
}

class Student extends FBObject {
  static tableName = 'Student';
  name: string = '';
  courses: Course[] = []; // Relation
}
```

保存关联：

```typescript
const c1 = new Course(); c1.objectId = 'course_id_1';
const c2 = new Course(); c2.objectId = 'course_id_2';

const student = new Student();
student.name = '张三';
student.courses = [c1, c2];
await student.save();
```

查询时展开关联字段：

```typescript
const students = await new FBQuery(Student).include('courses').find();
for (const student of students) {
  for (const course of student.courses) {
    console.log(course.name);
  }
}
```
