---
title: 工具方法
---

# 工具方法

## 获取服务器时间

```python
from freelybase import FreelyBase

fb = FreelyBase.get_instance()
server_time = fb.server_time()
print(server_time)  # "2026-04-21T10:30:00.123Z"
```

## 检查登录状态

```python
fb = FreelyBase.get_instance()
if fb.is_logged_in():
    print("已登录")
else:
    print("未登录")
```

## 清除查询缓存

```python
from freelybase import clear_query_cache
clear_query_cache()
```

## 调试模式

启用后会在控制台输出请求日志，建议仅在开发环境使用：

```python
FreelyBase.initialize(app_key="your_app_key", debug=True)

# 或运行时开启
FreelyBase.get_instance().debug = True
```
