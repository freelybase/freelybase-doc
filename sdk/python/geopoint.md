---
title: 地理位置
---

# 地理位置查询

## 创建地理位置

```python
from freelybase import FBGeoPoint

location = FBGeoPoint(39.9042, 116.4074)  # 纬度, 经度
```

## 在数据对象中使用

```python
from freelybase import FBObject, FBGeoPoint
from typing import Optional

class Store(FBObject):
    table_name = "Store"
    name: str = ""
    location: Optional[FBGeoPoint] = None

store = Store(name="星巴克", location=FBGeoPoint(39.9088, 116.4577))
store.save()
```

## 查询附近的对象

```python
my_location = FBGeoPoint(39.9100, 116.4100)

# 按距离升序排序，返回最近的 10 家
stores = FBQuery(Store).near("location", my_location).limit(10).find()
for store in stores:
    dist = my_location.distance_to(store.location)
    print(f"{store.name}: {dist:.2f}km")
```

## 查询指定范围内的对象

```python
# 5 公里内
stores = FBQuery(Store).within_kilometers("location", my_location, 5.0).find()

# 3 英里内
stores = FBQuery(Store).within_miles("location", my_location, 3.0).find()
```

## 查询矩形区域内的对象

```python
southwest = FBGeoPoint(39.90, 116.40)  # 西南角
northeast = FBGeoPoint(39.92, 116.42)  # 东北角

stores = FBQuery(Store).within_geo_box("location", southwest, northeast).find()
```

## 计算两点距离

```python
from freelybase import DistanceUnit

point1 = FBGeoPoint(39.9042, 116.4074)
point2 = FBGeoPoint(39.9088, 116.4577)

dist_km = point1.distance_to(point2)                          # 千米（默认）
dist_mi = point1.distance_to(point2, DistanceUnit.MILES)      # 英里
print(f"{dist_km:.2f}km / {dist_mi:.2f}mi")
```
