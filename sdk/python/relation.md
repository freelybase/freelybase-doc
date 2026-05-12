---
title: 数据关联
---

# 数据关联

FreelyBase 提供 Pointer（一对一、一对多）和 Relation（多对多）两种关联类型。

## 一对一关联（Pointer）

定义数据类：

```python
from freelybase import FBObject, FBUser
from typing import Optional

class AppUser(FBUser):
    nickname: str = ""

class Post(FBObject):
    table_name = "Post"
    title: str = ""
    author: Optional[AppUser] = None  # Pointer
```

保存关联：

```python
# 方式 1：使用完整对象
author = AppUser.current_user()
post = Post(title="我的文章", author=author)
post.save()

# 方式 2：只设置 object_id
author = AppUser()
author.object_id = "user_object_id"
post = Post(title="我的文章", author=author)
post.save()
```

查询时展开关联字段：

```python
from freelybase import FBQuery

posts = FBQuery(Post).include("author").find()
for post in posts:
    print(post.author.nickname)
```

## 多对多关联（Relation）

定义数据类：

```python
from typing import List

class Course(FBObject):
    table_name = "Course"
    name: str = ""

class Student(FBObject):
    table_name = "Student"
    name: str = ""
    courses: List[Course] = []  # Relation
```

保存关联：

```python
c1 = Course(); c1.object_id = "course_id_1"
c2 = Course(); c2.object_id = "course_id_2"
student = Student(name="张三", courses=[c1, c2])
student.save()
```

查询时展开关联字段：

```python
students = FBQuery(Student).include("courses").find()
for student in students:
    for course in student.courses:
        print(course.name)
```
