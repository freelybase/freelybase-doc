---
title: 地理位置
---

# 地理位置查询

## 创建地理位置

```java
FBGeoPoint location = new FBGeoPoint(39.9042, 116.4074);  // 纬度, 经度
```

## 在数据对象中使用

```java
public class Store extends FBObject {
    public String name = "";
    public FBGeoPoint location = null;
    public Store() { super("Store"); }
}

Store store = new Store();
store.name = "星巴克";
store.location = new FBGeoPoint(39.9088, 116.4577);
store.save(callback);
```

## 查询附近的对象

```java
FBGeoPoint myLocation = new FBGeoPoint(39.9100, 116.4100);

new FBQuery<>(Store.class)
    .near("location", myLocation)
    .limit(10)
    .find(new FBCallback<List<Store>>() {
        @Override
        public void onSuccess(List<Store> stores) {
            for (Store store : stores) {
                double dist = myLocation.distanceTo(store.location);
                Log.d("Store", store.name + ": " + String.format("%.2f", dist) + "km");
            }
        }
        @Override
        public void onFailure(FreelyBaseException e) { }
    });
```

## 查询指定范围内的对象

```java
// 5 公里内
new FBQuery<>(Store.class).withinKilometers("location", myLocation, 5.0).find(callback);

// 3 英里内
new FBQuery<>(Store.class).withinMiles("location", myLocation, 3.0).find(callback);
```

## 查询矩形区域内的对象

```java
FBGeoPoint southwest = new FBGeoPoint(39.90, 116.40);  // 西南角
FBGeoPoint northeast = new FBGeoPoint(39.92, 116.42);  // 东北角

new FBQuery<>(Store.class).withinGeoBox("location", southwest, northeast).find(callback);
```

## 计算两点距离

```java
FBGeoPoint point1 = new FBGeoPoint(39.9042, 116.4074);
FBGeoPoint point2 = new FBGeoPoint(39.9088, 116.4577);

double distKm = point1.distanceTo(point2);                          // 千米（默认）
double distMi = point1.distanceTo(point2, DistanceUnit.MILES);      // 英里
Log.d("Geo", String.format("%.2fkm / %.2fmi", distKm, distMi));
```
