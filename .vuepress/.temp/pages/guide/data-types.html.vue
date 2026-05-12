<template><div><h1 id="数据类型" tabindex="-1"><a class="header-anchor" href="#数据类型"><span>数据类型</span></a></h1>
<h2 id="基本类型" tabindex="-1"><a class="header-anchor" href="#基本类型"><span>基本类型</span></a></h2>
<table>
<thead>
<tr>
<th>类型</th>
<th>说明</th>
<th>示例</th>
</tr>
</thead>
<tbody>
<tr>
<td><code v-pre>String</code></td>
<td>字符串</td>
<td><code v-pre>&quot;hello&quot;</code></td>
</tr>
<tr>
<td><code v-pre>Number</code></td>
<td>整数或浮点数</td>
<td><code v-pre>42</code>, <code v-pre>3.14</code></td>
</tr>
<tr>
<td><code v-pre>Boolean</code></td>
<td>布尔值</td>
<td><code v-pre>true</code>, <code v-pre>false</code></td>
</tr>
<tr>
<td><code v-pre>Date</code></td>
<td>ISO 8601 日期时间</td>
<td><code v-pre>&quot;2026-04-08T10:00:00Z&quot;</code></td>
</tr>
<tr>
<td><code v-pre>Array</code></td>
<td>JSON 数组</td>
<td><code v-pre>[&quot;a&quot;, &quot;b&quot;, &quot;c&quot;]</code></td>
</tr>
<tr>
<td><code v-pre>Object</code></td>
<td>JSON 对象</td>
<td><code v-pre>{&quot;key&quot;: &quot;value&quot;}</code></td>
</tr>
<tr>
<td><code v-pre>File</code></td>
<td>文件路径（上传后返回）</td>
<td><code v-pre>&quot;/uploads/data-files/abc.jpg&quot;</code></td>
</tr>
</tbody>
</table>
<h2 id="特殊类型" tabindex="-1"><a class="header-anchor" href="#特殊类型"><span>特殊类型</span></a></h2>
<table>
<thead>
<tr>
<th>类型</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code v-pre>Pointer</code></td>
<td>指向另一张表某行的 <code v-pre>object_id</code>，支持 <code v-pre>include</code> 内联展开</td>
</tr>
<tr>
<td><code v-pre>Relation</code></td>
<td>多对多关系，存储为 <code v-pre>object_id</code> 数组，支持 <code v-pre>include</code> 展开</td>
</tr>
</tbody>
</table>
<h2 id="android-sdk-类型映射" tabindex="-1"><a class="header-anchor" href="#android-sdk-类型映射"><span>Android SDK 类型映射</span></a></h2>
<table>
<thead>
<tr>
<th>后端类型</th>
<th>Kotlin 类型</th>
</tr>
</thead>
<tbody>
<tr>
<td><code v-pre>String</code></td>
<td><code v-pre>String</code></td>
</tr>
<tr>
<td><code v-pre>Number</code></td>
<td><code v-pre>Int</code> / <code v-pre>Double</code></td>
</tr>
<tr>
<td><code v-pre>Boolean</code></td>
<td><code v-pre>Boolean</code></td>
</tr>
<tr>
<td><code v-pre>Date</code></td>
<td><code v-pre>String</code>（ISO 格式）</td>
</tr>
<tr>
<td><code v-pre>Array</code></td>
<td><code v-pre>MutableList&lt;T&gt;</code></td>
</tr>
<tr>
<td><code v-pre>Object</code></td>
<td>data class</td>
</tr>
<tr>
<td><code v-pre>File</code></td>
<td><code v-pre>FBFile?</code></td>
</tr>
<tr>
<td><code v-pre>Pointer</code></td>
<td><code v-pre>@Pointer var field: T?</code></td>
</tr>
<tr>
<td><code v-pre>Relation</code></td>
<td><code v-pre>@Relation var field: MutableList&lt;T&gt;</code></td>
</tr>
</tbody>
</table>
</div></template>


