<template><div><h1 id="api-速查表" tabindex="-1"><a class="header-anchor" href="#api-速查表"><span>API 速查表</span></a></h1>
<h2 id="用户系统" tabindex="-1"><a class="header-anchor" href="#用户系统"><span>用户系统</span></a></h2>
<table>
<thead>
<tr>
<th>方法</th>
<th>路径</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code v-pre>POST</code></td>
<td><code v-pre>/public/apps/{app_id}/auth/password/send-code</code></td>
<td>发送邮箱验证码</td>
</tr>
<tr>
<td><code v-pre>POST</code></td>
<td><code v-pre>/public/apps/{app_id}/auth/register</code></td>
<td>邮箱注册</td>
</tr>
<tr>
<td><code v-pre>POST</code></td>
<td><code v-pre>/public/apps/{app_id}/auth/sms/send-code</code></td>
<td>发送短信验证码</td>
</tr>
<tr>
<td><code v-pre>POST</code></td>
<td><code v-pre>/public/apps/{app_id}/auth/sms/register</code></td>
<td>手机号注册</td>
</tr>
<tr>
<td><code v-pre>POST</code></td>
<td><code v-pre>/public/apps/{app_id}/auth/login</code></td>
<td>账号密码登录</td>
</tr>
<tr>
<td><code v-pre>POST</code></td>
<td><code v-pre>/public/apps/{app_id}/auth/login/email-code</code></td>
<td>邮箱验证码登录</td>
</tr>
<tr>
<td><code v-pre>POST</code></td>
<td><code v-pre>/public/apps/{app_id}/auth/sms/login</code></td>
<td>手机号验证码登录</td>
</tr>
<tr>
<td><code v-pre>GET</code></td>
<td><code v-pre>/public/apps/{app_id}/auth/me</code></td>
<td>获取当前用户</td>
</tr>
<tr>
<td><code v-pre>PUT</code></td>
<td><code v-pre>/public/apps/{app_id}/auth/me</code></td>
<td>修改用户信息</td>
</tr>
<tr>
<td><code v-pre>PUT</code></td>
<td><code v-pre>/public/apps/{app_id}/auth/password</code></td>
<td>修改密码</td>
</tr>
<tr>
<td><code v-pre>POST</code></td>
<td><code v-pre>/public/apps/{app_id}/auth/password/reset</code></td>
<td>重置密码</td>
</tr>
</tbody>
</table>
<h2 id="数据操作" tabindex="-1"><a class="header-anchor" href="#数据操作"><span>数据操作</span></a></h2>
<table>
<thead>
<tr>
<th>方法</th>
<th>路径</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code v-pre>POST</code></td>
<td><code v-pre>/public/apps/{app_id}/classes/{table}</code></td>
<td>新增数据</td>
</tr>
<tr>
<td><code v-pre>GET</code></td>
<td><code v-pre>/public/apps/{app_id}/classes/{table}/{objectId}</code></td>
<td>获取单条</td>
</tr>
<tr>
<td><code v-pre>POST</code></td>
<td><code v-pre>/public/apps/{app_id}/classes/{table}/query</code></td>
<td>查询数据</td>
</tr>
<tr>
<td><code v-pre>PUT</code></td>
<td><code v-pre>/public/apps/{app_id}/classes/{table}/{objectId}</code></td>
<td>更新数据</td>
</tr>
<tr>
<td><code v-pre>DELETE</code></td>
<td><code v-pre>/public/apps/{app_id}/classes/{table}/{objectId}</code></td>
<td>删除数据</td>
</tr>
</tbody>
</table>
<h2 id="文件-加密-其他" tabindex="-1"><a class="header-anchor" href="#文件-加密-其他"><span>文件 / 加密 / 其他</span></a></h2>
<table>
<thead>
<tr>
<th>方法</th>
<th>路径</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code v-pre>POST</code></td>
<td><code v-pre>/public/apps/{app_id}/files</code></td>
<td>上传文件</td>
</tr>
<tr>
<td><code v-pre>GET</code></td>
<td><code v-pre>/public/server-time</code></td>
<td>获取服务器时间</td>
</tr>
<tr>
<td><code v-pre>GET</code></td>
<td><code v-pre>/crypto/public-key</code></td>
<td>获取 RSA 公钥</td>
</tr>
</tbody>
</table>
<h2 id="消息服务" tabindex="-1"><a class="header-anchor" href="#消息服务"><span>消息服务</span></a></h2>
<table>
<thead>
<tr>
<th>方法</th>
<th>路径</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code v-pre>POST</code></td>
<td><code v-pre>/apps/{app_id}/email-codes/send</code></td>
<td>发送邮件验证码</td>
</tr>
<tr>
<td><code v-pre>POST</code></td>
<td><code v-pre>/apps/{app_id}/email-codes/verify</code></td>
<td>验证邮件验证码</td>
</tr>
<tr>
<td><code v-pre>GET</code></td>
<td><code v-pre>/apps/{app_id}/email-codes/quota</code></td>
<td>查询邮件配额</td>
</tr>
<tr>
<td><code v-pre>POST</code></td>
<td><code v-pre>/apps/{app_id}/sms-codes/send</code></td>
<td>发送短信验证码</td>
</tr>
<tr>
<td><code v-pre>POST</code></td>
<td><code v-pre>/apps/{app_id}/sms-codes/verify</code></td>
<td>验证短信验证码</td>
</tr>
<tr>
<td><code v-pre>GET</code></td>
<td><code v-pre>/apps/{app_id}/sms-codes/quota</code></td>
<td>查询短信配额</td>
</tr>
</tbody>
</table>
<h2 id="实时监听" tabindex="-1"><a class="header-anchor" href="#实时监听"><span>实时监听</span></a></h2>
<table>
<thead>
<tr>
<th>协议</th>
<th>路径</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code v-pre>WebSocket</code></td>
<td><code v-pre>/ws/apps/{app_id}/tables?token=&lt;token&gt;</code></td>
<td>数据实时推送</td>
</tr>
</tbody>
</table>
</div></template>


