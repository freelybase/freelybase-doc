# 数据关联

在程序设计中，不同类型的数据之间可能存在某种关系。比如：帖子和作者的关系，一篇帖子只属于某个作者，这是一对一的关系。比如：帖子和评论的关系，一条评论只属于某一篇帖子，而一篇帖子对应有很多条评论，这是一对多的关系。比如：学生和课程的关系，一个学生可以选择很多课程，一个课程也可以被很多学生所选择，这是多对多的关系。

FreelyBase 提供了 Pointer（一对一、一对多）和 Relation（多对多）两种数据类型来解决这种业务需求。

## 一对一关联（Pointer）

定义数据类：

```kotlin
class Post : FBObject("Post") {
    var title: String = ""
    var content: String = ""
    
    @Pointer
    var author: AppUser? = null  // 一对一关联
}

class AppUser : FBUser() {
    var nickname: String = ""
}
```

创建关联数据：

```kotlin
// 方式 1：直接使用已有的用户对象
val currentUser = FBUser.restoreCurrentUserAs<AppUser>()
val post = Post().apply {
    title = "我的文章"
    content = "文章内容"
    author = currentUser  // 设置关联
}

post.save<Post>()
    .onSuccess { savedPost ->
        Log.d("Post", "文章保存成功，作者 ID: ${savedPost.author?.objectId}")
    }

// 方式 2：只设置 objectId（更简洁）
val post = Post().apply {
    title = "我的文章"
    content = "文章内容"
    author = AppUser().apply { 
        objectId = "user_object_id"  // 只需要 objectId
    }
}

post.save<Post>()
    .onSuccess { savedPost ->
        Log.d("Post", "文章保存成功")
    }
```

查询时展开关联字段：

```kotlin
FBQuery<Post>()
    .include("author")  // 展开 author 字段
    .find()
    .onSuccess { posts ->
        posts.forEach { post ->
            Log.d("Post", "标题: ${post.title}")
            Log.d("Post", "作者: ${post.author?.username}")
            Log.d("Post", "作者昵称: ${post.author?.nickname}")
        }
    }
```

## 多对多关联（Relation）

定义数据类：

```kotlin
class Student : FBObject("Student") {
    var name: String = ""
    
    @Relation
    var courses: MutableList<Course> = mutableListOf()  // 多对多关联
}

class Course : FBObject("Course") {
    var name: String = ""
    var teacher: String = ""
}
```

创建关联数据：

```kotlin
// 方式 1：使用完整的对象
val course1 = Course().apply {
    name = "Kotlin 编程"
    teacher = "张老师"
}

val course2 = Course().apply {
    name = "Android 开发"
    teacher = "李老师"
}

// 先保存课程
course1.save<Course>()
    .onSuccess { savedCourse1 ->
        course2.save<Course>()
            .onSuccess { savedCourse2 ->
                // 创建学生并关联课程
                val student = Student().apply {
                    name = "张三"
                    courses = mutableListOf(savedCourse1, savedCourse2)
                }
                
                student.save<Student>()
                    .onSuccess { savedStudent ->
                        Log.d("Student", "学生保存成功，选课数: ${savedStudent.courses.size}")
                    }
            }
    }

// 方式 2：只使用 objectId（更简洁）
val student = Student().apply {
    name = "张三"
    courses = mutableListOf(
        Course().apply { objectId = "course_id_1" },
        Course().apply { objectId = "course_id_2" }
    )
}

student.save<Student>()
    .onSuccess { savedStudent ->
        Log.d("Student", "学生保存成功")
    }
```

查询时展开关联字段：

```kotlin
FBQuery<Student>()
    .include("courses")  // 展开 courses 字段
    .find()
    .onSuccess { students ->
        students.forEach { student ->
            Log.d("Student", "学生: ${student.name}")
            student.courses.forEach { course ->
                Log.d("Student", "  课程: ${course.name}, 老师: ${course.teacher}")
            }
        }
    }
```

## 同时展开多个字段

```kotlin
FBQuery<Post>()
    .include("author", "category")
    .find()
```
