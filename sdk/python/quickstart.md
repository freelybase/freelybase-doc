# Python 快速开始

## 安装

```bash
pip install requests
```

将 `freelybase.py` 放入项目目录，或直接 import。

## 初始化

```python
from freelybase import FreelyBase, Query

fb = FreelyBase(
    base_url="https://www.freelybase.com/api",
    app_id="your_app_id"
)
```

## 基本用法

```python
# 发送验证码
fb.send_email_code("user@example.com")

# 注册
result = fb.register("user@example.com", "password123", email_code="123456")
token = result["access_token"]

# 登录
result = fb.login("user@example.com", "password123")
fb.set_token(result["access_token"])

# 新增数据
post = fb.create("Post", {"title": "Hello", "count": 1, "active": True})
print(post["object_id"])

# 查询
q = Query("Post").equal_to("active", True).order_by("-created_at").limit(20)
results = fb.find(q)

# 更新
fb.update("Post", post["object_id"], {"count": 2})

# 删除
fb.delete("Post", post["object_id"])
```

## 加密版本

```python
from freelybase import EncryptedFreelyBase

fb = EncryptedFreelyBase(
    base_url="https://www.freelybase.com/api",
    app_id="your_app_id"
)
fb.init_encryption()  # 拉取公钥，只需调用一次

# 之后所有 POST/PUT/PATCH/DELETE 请求自动加密
result = fb.login("user@example.com", "password123")
```
