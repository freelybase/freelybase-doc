---
title: 数据关联
---

# 数据关联

FreelyBase 提供 Pointer（一对一、一对多）和 Relation（多对多）两种关联类型。

## 一对一关联（Pointer）

定义数据类：

```java
public class AppUser extends FBUser {
    public String nickname = "";
}

public class Post extends FBObject {
    public String title = "";

    @Pointer
    public AppUser author = null;  // 一对一关联

    public Post() { super("Post"); }
}
```

保存关联：

```java
// 方式 1：使用完整对象
AppUser currentUser = FBUser.restoreCurrentUserAs(AppUser.class);
Post post = new Post();
post.title = "我的文章";
post.author = currentUser;
post.save(callback);

// 方式 2：只设置 objectId
AppUser author = new AppUser();
author.objectId = "user_object_id";
Post post = new Post();
post.title = "我的文章";
post.author = author;
post.save(callback);
```

查询时展开关联字段：

```java
new FBQuery<>(Post.class)
    .include("author")
    .find(new FBCallback<List<Post>>() {
        @Override
        public void onSuccess(List<Post> posts) {
            for (Post post : posts) {
                Log.d("Post", "作者: " + post.author.nickname);
            }
        }
        @Override
        public void onFailure(FreelyBaseException e) { }
    });
```

## 多对多关联（Relation）

定义数据类：

```java
public class Course extends FBObject {
    public String name = "";
    public Course() { super("Course"); }
}

public class Student extends FBObject {
    public String name = "";

    @Relation
    public List<Course> courses = new ArrayList<>();  // 多对多关联

    public Student() { super("Student"); }
}
```

保存关联：

```java
Course c1 = new Course(); c1.objectId = "course_id_1";
Course c2 = new Course(); c2.objectId = "course_id_2";

Student student = new Student();
student.name = "张三";
student.courses = Arrays.asList(c1, c2);
student.save(callback);
```

查询时展开关联字段：

```java
new FBQuery<>(Student.class)
    .include("courses")
    .find(new FBCallback<List<Student>>() {
        @Override
        public void onSuccess(List<Student> students) {
            for (Student s : students) {
                for (Course c : s.courses) {
                    Log.d("Student", s.name + " -> " + c.name);
                }
            }
        }
        @Override
        public void onFailure(FreelyBaseException e) { }
    });
```
