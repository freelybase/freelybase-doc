<template><div><h1 id="数据操作" tabindex="-1"><a class="header-anchor" href="#数据操作"><span>数据操作</span></a></h1>
<h2 id="创建数据对象" tabindex="-1"><a class="header-anchor" href="#创建数据对象"><span>创建数据对象</span></a></h2>
<p>定义数据类对应控制台Post表：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">class</span> Post <span class="token operator">:</span> <span class="token function">FBObject</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Post"</span></span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">var</span> title<span class="token operator">:</span> String <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">""</span></span></span>
<span class="line">    <span class="token keyword">var</span> content<span class="token operator">:</span> String <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">""</span></span></span>
<span class="line">    <span class="token keyword">var</span> author<span class="token operator">:</span> AppUser<span class="token operator">?</span> <span class="token operator">=</span> <span class="token keyword">null</span>  <span class="token comment">// Pointer 字段</span></span>
<span class="line">    <span class="token keyword">var</span> tags<span class="token operator">:</span> List<span class="token operator">&lt;</span>String<span class="token operator">></span> <span class="token operator">=</span> <span class="token function">emptyList</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">var</span> viewCount<span class="token operator">:</span> Int <span class="token operator">=</span> <span class="token number">0</span></span>
<span class="line">    <span class="token keyword">var</span> isPublished<span class="token operator">:</span> Boolean <span class="token operator">=</span> <span class="token boolean">false</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>创建并保存：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">val</span> post <span class="token operator">=</span> <span class="token function">Post</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">apply</span> <span class="token punctuation">{</span></span>
<span class="line">    title <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"Kotlin 协程入门"</span></span></span>
<span class="line">    content <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"协程是 Kotlin 的一大特色..."</span></span></span>
<span class="line">    tags <span class="token operator">=</span> <span class="token function">listOf</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Kotlin"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"协程"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"Android"</span></span><span class="token punctuation">)</span></span>
<span class="line">    viewCount <span class="token operator">=</span> <span class="token number">0</span></span>
<span class="line">    isPublished <span class="token operator">=</span> <span class="token boolean">true</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">post<span class="token punctuation">.</span><span class="token function">save</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span> savedPost <span class="token operator">-></span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Post"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"保存成功，ID: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">savedPost<span class="token punctuation">.</span>objectId</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="获取数据" tabindex="-1"><a class="header-anchor" href="#获取数据"><span>获取数据</span></a></h2>
<p>根据 objectId 获取：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">val</span> post <span class="token operator">=</span> <span class="token function">Post</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">apply</span> <span class="token punctuation">{</span></span>
<span class="line">    objectId <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"objectId"</span></span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">post<span class="token punctuation">.</span><span class="token function">fetch</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span> fetchedPost <span class="token operator">-></span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Post"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"标题: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">fetchedPost<span class="token punctuation">.</span>title</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onFailure</span> <span class="token punctuation">{</span> error <span class="token operator">-></span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">e</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Post"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"获取失败: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">error<span class="token punctuation">.</span>detail</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>通过查询获取：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line">FBQuery<span class="token operator">&lt;</span>Post<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">equalTo</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"title"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"我的第一篇文章"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">first</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span> post <span class="token operator">-></span></span>
<span class="line">        <span class="token keyword">if</span> <span class="token punctuation">(</span>post <span class="token operator">!=</span> <span class="token keyword">null</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">            Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Post"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"找到文章: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">post<span class="token punctuation">.</span>title</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token punctuation">}</span> <span class="token keyword">else</span> <span class="token punctuation">{</span></span>
<span class="line">            Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Post"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"未找到匹配的文章"</span></span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="更新数据" tabindex="-1"><a class="header-anchor" href="#更新数据"><span>更新数据</span></a></h2>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">val</span> post <span class="token operator">=</span> <span class="token function">Post</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">apply</span> <span class="token punctuation">{</span></span>
<span class="line">    objectId <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"post_id"</span></span></span>
<span class="line">    title <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"新标题"</span></span></span>
<span class="line">    content <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"新内容"</span></span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">post<span class="token punctuation">.</span><span class="token function">update</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span> updatedPost <span class="token operator">-></span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Post"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"更新成功"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="删除数据" tabindex="-1"><a class="header-anchor" href="#删除数据"><span>删除数据</span></a></h2>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">val</span> post <span class="token operator">=</span> <span class="token function">Post</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">apply</span> <span class="token punctuation">{</span></span>
<span class="line">    objectId <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"post_id"</span></span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">post<span class="token punctuation">.</span><span class="token function">delete</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Post"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"删除成功"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>批量删除：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line">FBQuery<span class="token operator">&lt;</span>Post<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">lessThan</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"viewCount"</span></span><span class="token punctuation">,</span> <span class="token number">10</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">find</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span> posts <span class="token operator">-></span></span>
<span class="line">        posts<span class="token punctuation">.</span><span class="token function">forEach</span> <span class="token punctuation">{</span> post <span class="token operator">-></span></span>
<span class="line">            post<span class="token punctuation">.</span><span class="token function">delete</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">                <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span></span>
<span class="line">                    Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Post"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"删除文章: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">post<span class="token punctuation">.</span>title</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span></span>
<span class="line">                <span class="token punctuation">}</span></span>
<span class="line">        <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="字段类型对照" tabindex="-1"><a class="header-anchor" href="#字段类型对照"><span>字段类型对照</span></a></h2>
<table>
<thead>
<tr>
<th>后端类型</th>
<th>Kotlin 声明</th>
</tr>
</thead>
<tbody>
<tr>
<td><code v-pre>String</code></td>
<td><code v-pre>var name: String = &quot;&quot;</code></td>
</tr>
<tr>
<td><code v-pre>Number</code></td>
<td><code v-pre>var count: Int = 0</code> / <code v-pre>var price: Double = 0.0</code></td>
</tr>
<tr>
<td><code v-pre>Boolean</code></td>
<td><code v-pre>var active: Boolean = false</code></td>
</tr>
<tr>
<td><code v-pre>Date</code></td>
<td><code v-pre>var birthday: String = &quot;&quot;</code> (ISO 格式)</td>
</tr>
<tr>
<td><code v-pre>Array</code></td>
<td><code v-pre>var tags: MutableList&lt;String&gt; = mutableListOf()</code></td>
</tr>
<tr>
<td><code v-pre>Object</code></td>
<td><code v-pre>var meta: MyData? = null</code> (data class)</td>
</tr>
<tr>
<td><code v-pre>File</code></td>
<td><code v-pre>var image: FBFile? = null</code></td>
</tr>
<tr>
<td><code v-pre>Pointer</code></td>
<td><code v-pre>@Pointer var author: AppUser? = null</code></td>
</tr>
<tr>
<td><code v-pre>Relation</code></td>
<td><code v-pre>@Relation var likes: MutableList&lt;AppUser&gt; = mutableListOf()</code></td>
</tr>
</tbody>
</table>
</div></template>


