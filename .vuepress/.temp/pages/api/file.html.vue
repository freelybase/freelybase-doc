<template><div><h1 id="文件管理" tabindex="-1"><a class="header-anchor" href="#文件管理"><span>文件管理</span></a></h1>
<h2 id="上传文件" tabindex="-1"><a class="header-anchor" href="#上传文件"><span>上传文件</span></a></h2>
<div class="language-http line-numbers-mode" data-highlighter="prismjs" data-ext="http" data-title="http"><pre v-pre><code><span class="line">POST /public/apps/{app_id}/files</span>
<span class="line"><span class="token header"><span class="token header-name keyword">Authorization</span><span class="token punctuation">:</span> <span class="token header-value">Bearer &lt;access_token></span></span></span>
<span class="line"><span class="token header"><span class="token header-name keyword">Content-Type</span><span class="token punctuation">:</span> <span class="token header-value">multipart/form-data</span></span></span>
<span class="line"></span>
<span class="line"><span class="token header"><span class="token header-name keyword">file</span><span class="token punctuation">:</span> <span class="token header-value">&lt;binary></span></span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p><strong>响应</strong></p>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json" data-title="json"><pre v-pre><code><span class="line"><span class="token punctuation">{</span> <span class="token property">"path"</span><span class="token operator">:</span> <span class="token string">"/uploads/data-files/abc123def456.jpg"</span> <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h2 id="访问文件" tabindex="-1"><a class="header-anchor" href="#访问文件"><span>访问文件</span></a></h2>
<div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text" data-title="text"><pre v-pre><code><span class="line">https://www.freelybase.com/api/uploads/data-files/abc123def456.jpg</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h2 id="存入数据字段" tabindex="-1"><a class="header-anchor" href="#存入数据字段"><span>存入数据字段</span></a></h2>
<p>上传后将 <code v-pre>path</code> 存入数据对象的 File 类型字段：</p>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json" data-title="json"><pre v-pre><code><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  <span class="token property">"data"</span><span class="token operator">:</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token property">"title"</span><span class="token operator">:</span> <span class="token string">"My Post"</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token property">"image"</span><span class="token operator">:</span> <span class="token string">"/uploads/data-files/abc123.jpg"</span></span>
<span class="line">  <span class="token punctuation">}</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="android-sdk-用法" tabindex="-1"><a class="header-anchor" href="#android-sdk-用法"><span>Android SDK 用法</span></a></h2>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token comment">// 上传本地文件</span></span>
<span class="line"><span class="token keyword">val</span> file <span class="token operator">=</span> FBFile<span class="token punctuation">.</span><span class="token function">upload</span><span class="token punctuation">(</span>localFile<span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 上传 Uri（系统文件选择器）</span></span>
<span class="line"><span class="token keyword">val</span> file <span class="token operator">=</span> FBFile<span class="token punctuation">.</span><span class="token function">upload</span><span class="token punctuation">(</span>contentResolver<span class="token punctuation">,</span> uri<span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 上传字节数组</span></span>
<span class="line"><span class="token keyword">val</span> file <span class="token operator">=</span> FBFile<span class="token punctuation">.</span><span class="token function">upload</span><span class="token punctuation">(</span>bytes<span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"photo.jpg"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"image/jpeg"</span></span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 存入数据对象</span></span>
<span class="line"><span class="token keyword">class</span> Post <span class="token operator">:</span> <span class="token function">FBObject</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Post"</span></span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">var</span> image<span class="token operator">:</span> FBFile<span class="token operator">?</span> <span class="token operator">=</span> <span class="token keyword">null</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">post<span class="token punctuation">.</span>image <span class="token operator">=</span> FBFile<span class="token punctuation">.</span><span class="token function">upload</span><span class="token punctuation">(</span>contentResolver<span class="token punctuation">,</span> uri<span class="token punctuation">)</span></span>
<span class="line">post<span class="token punctuation">.</span><span class="token function">save</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 查询后获取 URL</span></span>
<span class="line"><span class="token keyword">val</span> post <span class="token operator">=</span> FBQuery<span class="token operator">&lt;</span>Post<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">getObject</span><span class="token punctuation">(</span>id<span class="token punctuation">)</span></span>
<span class="line"><span class="token function">println</span><span class="token punctuation">(</span>post<span class="token punctuation">.</span>image<span class="token operator">?</span><span class="token punctuation">.</span>url<span class="token punctuation">)</span>   <span class="token comment">// https://www.freelybase.com/api/uploads/...</span></span>
<span class="line"><span class="token function">println</span><span class="token punctuation">(</span>post<span class="token punctuation">.</span>image<span class="token operator">?</span><span class="token punctuation">.</span>name<span class="token punctuation">)</span>  <span class="token comment">// 文件名</span></span>
<span class="line"><span class="token function">println</span><span class="token punctuation">(</span>post<span class="token punctuation">.</span>image<span class="token operator">?</span><span class="token punctuation">.</span>path<span class="token punctuation">)</span>  <span class="token comment">// /uploads/data-files/...</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div></div></template>


