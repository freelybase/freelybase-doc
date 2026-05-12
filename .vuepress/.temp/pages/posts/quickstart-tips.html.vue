<template><div><p>整理了一些新手常见问题和使用技巧，帮助你更快上手 FreelyBase。</p>
<!-- more -->
<h2 id="_1-初始化放在-application-里" tabindex="-1"><a class="header-anchor" href="#_1-初始化放在-application-里"><span>1. 初始化放在 Application 里</span></a></h2>
<p>不要在 Activity 里初始化，应该放在 <code v-pre>Application.onCreate()</code>：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">class</span> MyApp <span class="token operator">:</span> <span class="token function">Application</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">override</span> <span class="token keyword">fun</span> <span class="token function">onCreate</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">        <span class="token keyword">super</span><span class="token punctuation">.</span><span class="token function">onCreate</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">        FreelyBase<span class="token punctuation">.</span><span class="token function">initialize</span><span class="token punctuation">(</span><span class="token keyword">this</span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"your_app_id"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="_2-pointer-和-relation-的区别" tabindex="-1"><a class="header-anchor" href="#_2-pointer-和-relation-的区别"><span>2. Pointer 和 Relation 的区别</span></a></h2>
<ul>
<li><strong>Pointer</strong>：多对一，比如帖子的作者。用 <code v-pre>@Pointer</code> 注解</li>
<li><strong>Relation</strong>：多对多，比如帖子的点赞用户列表。用 <code v-pre>@Relation</code> 注解</li>
</ul>
<p>查询时用 <code v-pre>include(&quot;author&quot;)</code> 展开 Pointer 字段。</p>
<h2 id="_3-实时监听记得在-ondestroy-取消" tabindex="-1"><a class="header-anchor" href="#_3-实时监听记得在-ondestroy-取消"><span>3. 实时监听记得在 onDestroy 取消</span></a></h2>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">override</span> <span class="token keyword">fun</span> <span class="token function">onDestroy</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">super</span><span class="token punctuation">.</span><span class="token function">onDestroy</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    liveQuery<span class="token punctuation">.</span><span class="token function">unsubscribe</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="_4-文件上传推荐用-uri" tabindex="-1"><a class="header-anchor" href="#_4-文件上传推荐用-uri"><span>4. 文件上传推荐用 Uri</span></a></h2>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line">FBFile<span class="token punctuation">.</span><span class="token function">upload</span><span class="token punctuation">(</span>contentResolver<span class="token punctuation">,</span> uri<span class="token punctuation">)</span> <span class="token punctuation">{</span> file <span class="token operator">-></span></span>
<span class="line">    <span class="token comment">// file.url 即可直接使用</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div></div></template>


