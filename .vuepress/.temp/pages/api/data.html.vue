<template><div><h1 id="数据操作" tabindex="-1"><a class="header-anchor" href="#数据操作"><span>数据操作</span></a></h1>
<p>所有数据接口均需携带 <code v-pre>Authorization: Bearer &lt;access_token&gt;</code>。</p>
<h2 id="新增数据" tabindex="-1"><a class="header-anchor" href="#新增数据"><span>新增数据</span></a></h2>
<div class="language-http line-numbers-mode" data-highlighter="prismjs" data-ext="http" data-title="http"><pre v-pre><code><span class="line">POST /public/apps/{app_id}/classes/{table_name}</span>
<span class="line"><span class="token header"><span class="token header-name keyword">Content-Type</span><span class="token punctuation">:</span> <span class="token header-value">application/json</span></span></span>
<span class="line"><span class="token application-json"></span>
<span class="line"><span class="token punctuation">{</span></span>
<span class="line">  <span class="token string-property property">"data"</span><span class="token operator">:</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token string-property property">"title"</span><span class="token operator">:</span> <span class="token string">"Hello World"</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token string-property property">"count"</span><span class="token operator">:</span> <span class="token number">1</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token string-property property">"active"</span><span class="token operator">:</span> <span class="token boolean">true</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token string-property property">"tags"</span><span class="token operator">:</span> <span class="token punctuation">[</span><span class="token string">"vue"</span><span class="token punctuation">,</span> <span class="token string">"ts"</span><span class="token punctuation">]</span></span>
<span class="line">  <span class="token punctuation">}</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p><strong>响应（HTTP 201）</strong></p>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json" data-title="json"><pre v-pre><code><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  <span class="token property">"object_id"</span><span class="token operator">:</span> <span class="token string">"a1b2c3d4e5"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"created_at"</span><span class="token operator">:</span> <span class="token string">"2026-04-08T10:00:00"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"updated_at"</span><span class="token operator">:</span> <span class="token string">"2026-04-08T10:00:00"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"data"</span><span class="token operator">:</span> <span class="token punctuation">{</span> <span class="token property">"title"</span><span class="token operator">:</span> <span class="token string">"Hello World"</span><span class="token punctuation">,</span> <span class="token property">"count"</span><span class="token operator">:</span> <span class="token number">1</span> <span class="token punctuation">}</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="获取单条数据" tabindex="-1"><a class="header-anchor" href="#获取单条数据"><span>获取单条数据</span></a></h2>
<div class="language-http line-numbers-mode" data-highlighter="prismjs" data-ext="http" data-title="http"><pre v-pre><code><span class="line">GET /public/apps/{app_id}/classes/{table_name}/{object_id}</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><p><strong>可选参数</strong></p>
<table>
<thead>
<tr>
<th>参数</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code v-pre>include</code></td>
<td>内联展开 Pointer/Relation 字段，逗号分隔</td>
</tr>
<tr>
<td><code v-pre>keys</code></td>
<td>仅返回指定字段，逗号分隔</td>
</tr>
</tbody>
</table>
<h2 id="查询数据" tabindex="-1"><a class="header-anchor" href="#查询数据"><span>查询数据</span></a></h2>
<div class="language-http line-numbers-mode" data-highlighter="prismjs" data-ext="http" data-title="http"><pre v-pre><code><span class="line">POST /public/apps/{app_id}/classes/{table_name}/query</span>
<span class="line"><span class="token header"><span class="token header-name keyword">Content-Type</span><span class="token punctuation">:</span> <span class="token header-value">application/json</span></span></span>
<span class="line"><span class="token application-json"></span>
<span class="line"><span class="token punctuation">{</span></span>
<span class="line">  <span class="token property">"where"</span><span class="token operator">:</span> <span class="token punctuation">[</span></span>
<span class="line">    <span class="token punctuation">{</span> <span class="token property">"field"</span><span class="token operator">:</span> <span class="token string">"active"</span><span class="token punctuation">,</span> <span class="token property">"op"</span><span class="token operator">:</span> <span class="token string">"eq"</span><span class="token punctuation">,</span> <span class="token property">"value"</span><span class="token operator">:</span> <span class="token boolean">true</span> <span class="token punctuation">}</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token punctuation">{</span> <span class="token property">"field"</span><span class="token operator">:</span> <span class="token string">"count"</span><span class="token punctuation">,</span> <span class="token property">"op"</span><span class="token operator">:</span> <span class="token string">"gt"</span><span class="token punctuation">,</span> <span class="token property">"value"</span><span class="token operator">:</span> <span class="token number">0</span> <span class="token punctuation">}</span></span>
<span class="line">  <span class="token punctuation">]</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"or_"</span><span class="token operator">:</span> <span class="token punctuation">[</span></span>
<span class="line">    <span class="token punctuation">{</span> <span class="token property">"field"</span><span class="token operator">:</span> <span class="token string">"featured"</span><span class="token punctuation">,</span> <span class="token property">"op"</span><span class="token operator">:</span> <span class="token string">"eq"</span><span class="token punctuation">,</span> <span class="token property">"value"</span><span class="token operator">:</span> <span class="token boolean">true</span> <span class="token punctuation">}</span></span>
<span class="line">  <span class="token punctuation">]</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"order_by"</span><span class="token operator">:</span> <span class="token string">"-created_at"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"skip"</span><span class="token operator">:</span> <span class="token number">0</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"limit"</span><span class="token operator">:</span> <span class="token number">20</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"keys"</span><span class="token operator">:</span> <span class="token punctuation">[</span><span class="token string">"title"</span><span class="token punctuation">,</span> <span class="token string">"count"</span><span class="token punctuation">]</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"include"</span><span class="token operator">:</span> <span class="token punctuation">[</span><span class="token string">"author"</span><span class="token punctuation">]</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"count"</span><span class="token operator">:</span> <span class="token boolean">false</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h3 id="查询操作符" tabindex="-1"><a class="header-anchor" href="#查询操作符"><span>查询操作符</span></a></h3>
<table>
<thead>
<tr>
<th>op</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code v-pre>eq</code></td>
<td>等于</td>
</tr>
<tr>
<td><code v-pre>ne</code></td>
<td>不等于</td>
</tr>
<tr>
<td><code v-pre>gt</code></td>
<td>大于</td>
</tr>
<tr>
<td><code v-pre>gte</code></td>
<td>大于等于</td>
</tr>
<tr>
<td><code v-pre>lt</code></td>
<td>小于</td>
</tr>
<tr>
<td><code v-pre>lte</code></td>
<td>小于等于</td>
</tr>
<tr>
<td><code v-pre>contains</code></td>
<td>包含字符串（模糊）</td>
</tr>
<tr>
<td><code v-pre>startswith</code></td>
<td>前缀匹配</td>
</tr>
<tr>
<td><code v-pre>endswith</code></td>
<td>后缀匹配</td>
</tr>
<tr>
<td><code v-pre>in</code></td>
<td>值在列表中</td>
</tr>
<tr>
<td><code v-pre>nin</code></td>
<td>值不在列表中</td>
</tr>
<tr>
<td><code v-pre>exists</code></td>
<td>字段存在且非空</td>
</tr>
<tr>
<td><code v-pre>nexists</code></td>
<td>字段不存在或为空</td>
</tr>
</tbody>
</table>
<div class="custom-container tip"><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 8h.01"></path><path d="M11 12h1v4h1"></path></g></svg><p class="custom-container-title">TIP</p><p><code v-pre>where</code> 中多个条件为 AND 关系，<code v-pre>or_</code> 中多个条件为 OR 关系，两者可同时使用。</p>
</div><p><code v-pre>order_by</code> 字段名前加 <code v-pre>-</code> 表示降序，如 <code v-pre>&quot;-created_at&quot;</code>。</p>
<h3 id="仅统计数量" tabindex="-1"><a class="header-anchor" href="#仅统计数量"><span>仅统计数量</span></a></h3>
<p>设置 <code v-pre>&quot;count&quot;: true</code> 时，只返回数量，不返回数据：</p>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json" data-title="json"><pre v-pre><code><span class="line"><span class="token punctuation">{</span> <span class="token property">"count"</span><span class="token operator">:</span> <span class="token boolean">true</span><span class="token punctuation">,</span> <span class="token property">"where"</span><span class="token operator">:</span> <span class="token punctuation">[</span>...<span class="token punctuation">]</span> <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><p><strong>响应</strong></p>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json" data-title="json"><pre v-pre><code><span class="line"><span class="token punctuation">{</span> <span class="token property">"results"</span><span class="token operator">:</span> <span class="token punctuation">[</span><span class="token punctuation">]</span><span class="token punctuation">,</span> <span class="token property">"count"</span><span class="token operator">:</span> <span class="token number">42</span> <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h2 id="更新数据-合并更新" tabindex="-1"><a class="header-anchor" href="#更新数据-合并更新"><span>更新数据（合并更新）</span></a></h2>
<p>只传需要修改的字段，不影响其他字段。</p>
<div class="language-http line-numbers-mode" data-highlighter="prismjs" data-ext="http" data-title="http"><pre v-pre><code><span class="line">PUT /public/apps/{app_id}/classes/{table_name}/{object_id}</span>
<span class="line"><span class="token header"><span class="token header-name keyword">Content-Type</span><span class="token punctuation">:</span> <span class="token header-value">application/json</span></span></span>
<span class="line"><span class="token application-json"></span>
<span class="line"><span class="token punctuation">{</span> <span class="token property">"data"</span><span class="token operator">:</span> <span class="token punctuation">{</span> <span class="token property">"count"</span><span class="token operator">:</span> <span class="token number">2</span><span class="token punctuation">,</span> <span class="token property">"active"</span><span class="token operator">:</span> <span class="token boolean">false</span> <span class="token punctuation">}</span> <span class="token punctuation">}</span></span>
<span class="line"></span></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="删除数据" tabindex="-1"><a class="header-anchor" href="#删除数据"><span>删除数据</span></a></h2>
<div class="language-http line-numbers-mode" data-highlighter="prismjs" data-ext="http" data-title="http"><pre v-pre><code><span class="line">DELETE /public/apps/{app_id}/classes/{table_name}/{object_id}</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><p><strong>响应</strong></p>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json" data-title="json"><pre v-pre><code><span class="line"><span class="token punctuation">{</span> <span class="token property">"detail"</span><span class="token operator">:</span> <span class="token string">"deleted"</span><span class="token punctuation">,</span> <span class="token property">"object_id"</span><span class="token operator">:</span> <span class="token string">"a1b2c3d4e5"</span> <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div></div></template>


