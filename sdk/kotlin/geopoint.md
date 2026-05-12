# 地理位置查询

FreelyBase SDK 提供了完整的地理位置功能，支持存储地理坐标、计算距离、查询附近的对象等。

## 创建地理位置

使用 `FBGeoPoint` 类创建地理位置坐标：

```kotlin
// 创建地理位置（纬度，经度）
val location = FBGeoPoint(39.9042, 116.4074)  // 北京天安门

// 纬度范围：-90.0 到 90.0
// 经度范围：-180.0 到 180.0
```

## 在数据对象中使用

定义包含地理位置字段的数据类：

```kotlin
class Store : FBObject("Store") {
    var name: String = ""
    var address: String = ""
    var location: FBGeoPoint? = null
}
```

保存带地理位置的数据：

```kotlin
val store = Store().apply {
    name = "星巴克（国贸店）"
    address = "北京市朝阳区建国门外大街1号"
    location = FBGeoPoint(39.9088, 116.4577)
}

store.save()
    .onSuccess { savedStore ->
        Log.d("Store", "店铺保存成功")
    }
```

## 查询附近的对象

查询距离当前位置最近的店铺：

```kotlin
// 当前位置
val myLocation = FBGeoPoint(39.9100, 116.4100)

// 查询最近的 10 家店铺（按距离升序排序）
FBQuery<Store>()
    .near("location", myLocation)
    .limit(10)
    .find()
    .onSuccess { stores ->
        stores.forEach { store ->
            // 计算距离
            val distance = myLocation.distanceTo(store.location!!)
            Log.d("Store", "${store.name}: ${String.format("%.2f", distance)}km")
        }
    }
```

## 查询指定范围内的对象

### 查询 5 公里内的店铺

```kotlin
val myLocation = FBGeoPoint(39.9100, 116.4100)

FBQuery<Store>()
    .withinKilometers("location", myLocation, 5.0)  // 5 公里内
    .find()
    .onSuccess { stores ->
        Log.d("Store", "找到 ${stores.size} 家店铺")
    }
```

### 查询 3 英里内的店铺

```kotlin
FBQuery<Store>()
    .withinMiles("location", myLocation, 3.0)  // 3 英里内
    .find()
```

## 查询矩形区域内的对象

查询指定矩形区域内的店铺：

```kotlin
// 定义矩形区域（西南角和东北角）
val southwest = FBGeoPoint(39.90, 116.40)  // 西南角
val northeast = FBGeoPoint(39.92, 116.42)  // 东北角

FBQuery<Store>()
    .withinGeoBox("location", southwest, northeast)
    .find()
    .onSuccess { stores ->
        Log.d("Store", "区域内有 ${stores.size} 家店铺")
    }
```

## 计算距离

### 计算两点之间的距离

```kotlin
val point1 = FBGeoPoint(39.9042, 116.4074)  // 天安门
val point2 = FBGeoPoint(39.9088, 116.4577)  // 国贸

// 计算距离（千米）
val distanceKm = point1.distanceTo(point2)
Log.d("Distance", "距离: ${String.format("%.2f", distanceKm)}km")

// 计算距离（英里）
val distanceMiles = point1.distanceTo(point2, DistanceUnit.MILES)
Log.d("Distance", "距离: ${String.format("%.2f", distanceMiles)}英里")
```

### 距离单位

```kotlin
enum class DistanceUnit {
    KILOMETERS,  // 千米
    MILES,       // 英里
    RADIANS      // 弧度
}
```

## 完整示例：附近的店铺

```kotlin
class NearbyStoresActivity : AppCompatActivity() {
    
    private lateinit var binding: ActivityNearbyStoresBinding
    private lateinit var adapter: StoreAdapter
    private var myLocation: FBGeoPoint? = null
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityNearbyStoresBinding.inflate(layoutInflater)
        setContentView(binding.root)
        
        // 获取当前位置
        getCurrentLocation { latitude, longitude ->
            myLocation = FBGeoPoint(latitude, longitude)
            loadNearbyStores()
        }
        
        // 刷新按钮
        binding.btnRefresh.setOnClickListener {
            loadNearbyStores()
        }
    }
    
    private fun loadNearbyStores() {
        val location = myLocation ?: return
        
        binding.progressBar.visibility = View.VISIBLE
        
        FBQuery<Store>()
            .near("location", location)
            .limit(20)
            .find()
            .onSuccess { stores ->
                binding.progressBar.visibility = View.GONE
                
                // 计算距离并排序
                val storesWithDistance = stores.map { store ->
                    val distance = location.distanceTo(store.location!!)
                    StoreWithDistance(store, distance)
                }.sortedBy { it.distance }
                
                adapter.submitList(storesWithDistance)
            }
            .onFailure { error ->
                binding.progressBar.visibility = View.GONE
                Toast.makeText(this, "加载失败: ${error.message}", Toast.LENGTH_SHORT).show()
            }
    }
    
    private fun getCurrentLocation(callback: (Double, Double) -> Unit) {
        // 使用 Android Location API 获取当前位置
        // 这里简化处理，实际应用中需要处理权限和位置服务
        val locationManager = getSystemService(Context.LOCATION_SERVICE) as LocationManager
        
        if (ActivityCompat.checkSelfPermission(this, Manifest.permission.ACCESS_FINE_LOCATION) 
            == PackageManager.PERMISSION_GRANTED) {
            
            locationManager.requestSingleUpdate(
                LocationManager.GPS_PROVIDER,
                { location ->
                    callback(location.latitude, location.longitude)
                },
                null
            )
        }
    }
}

data class StoreWithDistance(
    val store: Store,
    val distance: Double
)
```

## 使用场景

### 1. 附近的餐厅

```kotlin
FBQuery<Restaurant>()
    .near("location", myLocation)
    .equalTo("isOpen", true)
    .limit(10)
    .find()
```

### 2. 配送范围检查

```kotlin
fun isWithinDeliveryRange(userLocation: FBGeoPoint): Boolean {
    val storeLocation = FBGeoPoint(39.9042, 116.4074)
    val distance = storeLocation.distanceTo(userLocation)
    return distance <= 5.0  // 5 公里内可配送
}
```

### 3. 签到功能

```kotlin
fun checkIn(venueLocation: FBGeoPoint, userLocation: FBGeoPoint) {
    val distance = venueLocation.distanceTo(userLocation)
    
    if (distance <= 0.1) {  // 100 米内可以签到
        // 保存签到记录
        val checkIn = CheckIn().apply {
            userId = FBUser.currentUser()?.objectId ?: ""
            location = userLocation
        }
        checkIn.save()
    } else {
        Toast.makeText(this, "您距离签到地点还有 ${(distance * 1000).toInt()}米", Toast.LENGTH_SHORT).show()
    }
}
```

## 注意事项

### 1. 坐标范围

- 纬度：-90.0 到 90.0
- 经度：-180.0 到 180.0

### 2. 距离计算

- 使用 Haversine 公式计算球面距离
- 默认单位为千米
- 支持千米、英里、弧度三种单位

### 3. 查询性能

- 地理位置查询需要在后端建立地理位置索引
- 建议限制查询范围（使用 `withinKilometers` 或 `withinMiles`）
- 使用 `limit()` 限制返回数量

### 4. 权限要求

获取用户位置需要申请 Android 位置权限，在 `AndroidManifest.xml` 中添加：

```xml
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
```

### 5. 最佳实践

- 缓存用户位置，避免频繁请求
- 提供手动刷新功能
- 显示距离信息给用户
- 处理位置服务不可用的情况

## 相关链接

- [数据查询](./query.md) - 了解更多查询方式
- [数据操作](./data.md) - 数据的 CRUD 操作
- [快速开始](./quickstart.md) - SDK 基础使用
