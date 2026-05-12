---
title: 地理位置
---

# 地理位置查询

## 创建地理位置

```typescript
import { FBGeoPoint } from 'freelybase';

const location = new FBGeoPoint(39.9042, 116.4074); // 纬度, 经度
```

## 在数据对象中使用

```typescript
class Store extends FBObject {
  static tableName = 'Store';
  name: string = '';
  location: FBGeoPoint | null = null;
}

const store = new Store();
store.name = '星巴克';
store.location = new FBGeoPoint(39.9088, 116.4577);
await store.save();
```

## 查询附近的对象

```typescript
const myLocation = new FBGeoPoint(39.9100, 116.4100);

const stores = await new FBQuery(Store).near('location', myLocation).limit(10).find();
for (const store of stores) {
  const dist = myLocation.distanceTo(store.location!);
  console.log(`${store.name}: ${dist.toFixed(2)}km`);
}
```

## 查询指定范围内的对象

```typescript
// 5 公里内
const stores = await new FBQuery(Store).withinKilometers('location', myLocation, 5).find();

// 3 英里内
const stores = await new FBQuery(Store).withinMiles('location', myLocation, 3).find();
```

## 查询矩形区域内的对象

```typescript
const southwest = new FBGeoPoint(39.90, 116.40);
const northeast = new FBGeoPoint(39.92, 116.42);

const stores = await new FBQuery(Store).withinGeoBox('location', southwest, northeast).find();
```

## 计算两点距离

```typescript
import { DistanceUnit } from 'freelybase';

const point1 = new FBGeoPoint(39.9042, 116.4074);
const point2 = new FBGeoPoint(39.9088, 116.4577);

const distKm = point1.distanceTo(point2);                          // 千米（默认）
const distMi = point1.distanceTo(point2, DistanceUnit.MILES);      // 英里
console.log(`${distKm.toFixed(2)}km / ${distMi.toFixed(2)}mi`);
```
