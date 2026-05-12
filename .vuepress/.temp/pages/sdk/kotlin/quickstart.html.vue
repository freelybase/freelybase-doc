<template><div><h1 id="kotlin-sdk-快速开始" tabindex="-1"><a class="header-anchor" href="#kotlin-sdk-快速开始"><span>Kotlin SDK 快速开始</span></a></h1>
<h2 id="创建应用" tabindex="-1"><a class="header-anchor" href="#创建应用"><span>创建应用</span></a></h2>
<ol>
<li>访问 <a href="https://www.freelybase.com" target="_blank" rel="noopener noreferrer">FreelyBase 控制台<ExternalLinkIcon/></a></li>
<li>注册并登录账号</li>
<li>点击「创建应用」按钮</li>
<li>填写应用名称和描述</li>
<li>创建成功后，在应用详情页获取 AppKey</li>
</ol>
<h2 id="获取-appkey" tabindex="-1"><a class="header-anchor" href="#获取-appkey"><span>获取 AppKey</span></a></h2>
<p>在控制台的应用详情页面，可以看到：</p>
<ul>
<li><strong>AppKey</strong>：用于 SDK 初始化的密钥</li>
</ul>
<h2 id="安装-sdk" tabindex="-1"><a class="header-anchor" href="#安装-sdk"><span>安装 SDK</span></a></h2>
<p>在项目的 <code v-pre>settings.gradle.kts</code> 中添加 Maven 仓库：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line">dependencyResolutionManagement <span class="token punctuation">{</span></span>
<span class="line">    repositories <span class="token punctuation">{</span></span>
<span class="line">        <span class="token function">google</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token function">mavenCentral</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">        maven <span class="token punctuation">{</span> url <span class="token operator">=</span> <span class="token function">uri</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"https://jitpack.io"</span></span><span class="token punctuation">)</span> <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>在 app 模块的 <code v-pre>build.gradle.kts</code> 中添加依赖：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line">dependencies <span class="token punctuation">{</span></span>
<span class="line">    <span class="token function">implementation</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"com.github.freelybase:kotlin-sdk:1.0.0"</span></span><span class="token punctuation">)</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="初始化-sdk" tabindex="-1"><a class="header-anchor" href="#初始化-sdk"><span>初始化 SDK</span></a></h2>
<p>在 Application 类中初始化 SDK：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">class</span> FreelyBaseApp <span class="token operator">:</span> <span class="token function">Application</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">override</span> <span class="token keyword">fun</span> <span class="token function">onCreate</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">        <span class="token keyword">super</span><span class="token punctuation">.</span><span class="token function">onCreate</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">        FreelyBase<span class="token punctuation">.</span><span class="token function">initialize</span><span class="token punctuation">(</span></span>
<span class="line">            context <span class="token operator">=</span> <span class="token keyword">this</span><span class="token punctuation">,</span></span>
<span class="line">            appKey <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"your_app_key"</span></span></span>
<span class="line">        <span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>在 <code v-pre>AndroidManifest.xml</code> 中注册 Application：</p>
<div class="language-xml line-numbers-mode" data-highlighter="prismjs" data-ext="xml" data-title="xml"><pre v-pre><code><span class="line"><span class="token tag"><span class="token tag"><span class="token punctuation">&lt;</span>application</span></span>
<span class="line">    <span class="token attr-name"><span class="token namespace">android:</span>name</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">"</span>.FreelyBaseApp<span class="token punctuation">"</span></span></span>
<span class="line">    <span class="token attr-name"><span class="token namespace">android:</span>icon</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">"</span>@mipmap/ic_launcher<span class="token punctuation">"</span></span></span>
<span class="line">    <span class="token attr-name"><span class="token namespace">android:</span>label</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">"</span>@string/app_name<span class="token punctuation">"</span></span></span>
<span class="line">    <span class="token attr-name">...</span><span class="token punctuation">></span></span></span>
<span class="line"><span class="token tag"><span class="token tag"><span class="token punctuation">&lt;/</span>application</span><span class="token punctuation">></span></span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="定义数据类" tabindex="-1"><a class="header-anchor" href="#定义数据类"><span>定义数据类</span></a></h2>
<p>所有数据类都应继承 <code v-pre>FBObject</code>：</p>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">class</span> Post <span class="token operator">:</span> <span class="token function">FBObject</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Post"</span></span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">var</span> title<span class="token operator">:</span> String <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">""</span></span></span>
<span class="line">    <span class="token keyword">var</span> content<span class="token operator">:</span> String <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">""</span></span></span>
<span class="line">    <span class="token keyword">var</span> viewCount<span class="token operator">:</span> Int <span class="token operator">=</span> <span class="token number">0</span></span>
<span class="line">    <span class="token keyword">var</span> isPublished<span class="token operator">:</span> Boolean <span class="token operator">=</span> <span class="token boolean">false</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="增加一行数据" tabindex="-1"><a class="header-anchor" href="#增加一行数据"><span>增加一行数据</span></a></h2>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">val</span> post <span class="token operator">=</span> <span class="token function">Post</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">apply</span> <span class="token punctuation">{</span></span>
<span class="line">    title <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"我的第一篇文章"</span></span></span>
<span class="line">    content <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"这是文章内容"</span></span></span>
<span class="line">    viewCount <span class="token operator">=</span> <span class="token number">0</span></span>
<span class="line">    isPublished <span class="token operator">=</span> <span class="token boolean">true</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">post<span class="token punctuation">.</span><span class="token function">save</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span> savedPost <span class="token operator">-></span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Post"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"保存成功，ID: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">savedPost<span class="token punctuation">.</span>objectId</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onFailure</span> <span class="token punctuation">{</span> error <span class="token operator">-></span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">e</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Post"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"保存失败: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">error<span class="token punctuation">.</span>message</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="获取一行数据" tabindex="-1"><a class="header-anchor" href="#获取一行数据"><span>获取一行数据</span></a></h2>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">val</span> post <span class="token operator">=</span> <span class="token function">Post</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">apply</span> <span class="token punctuation">{</span></span>
<span class="line">    objectId <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"objectId"</span></span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">post<span class="token punctuation">.</span><span class="token function">fetch</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span> fetchedPost <span class="token operator">-></span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Post"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"标题: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">fetchedPost<span class="token punctuation">.</span>title</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="修改一行数据" tabindex="-1"><a class="header-anchor" href="#修改一行数据"><span>修改一行数据</span></a></h2>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">val</span> post <span class="token operator">=</span> <span class="token function">Post</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">apply</span> <span class="token punctuation">{</span></span>
<span class="line">    objectId <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"objectId"</span></span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 先获取最新数据</span></span>
<span class="line">post<span class="token punctuation">.</span><span class="token function">fetch</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span> fetchedPost <span class="token operator">-></span></span>
<span class="line">        <span class="token comment">// 修改字段</span></span>
<span class="line">        fetchedPost<span class="token punctuation">.</span>viewCount <span class="token operator">+=</span> <span class="token number">1</span></span>
<span class="line">        </span>
<span class="line">        <span class="token comment">// 更新到服务器</span></span>
<span class="line">        fetchedPost<span class="token punctuation">.</span><span class="token function">update</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span> updatedPost <span class="token operator">-></span></span>
<span class="line">                Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Post"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"更新成功"</span></span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="删除一行数据" tabindex="-1"><a class="header-anchor" href="#删除一行数据"><span>删除一行数据</span></a></h2>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">val</span> post <span class="token operator">=</span> <span class="token function">Post</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">apply</span> <span class="token punctuation">{</span></span>
<span class="line">    objectId <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"objectId"</span></span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">post<span class="token punctuation">.</span><span class="token function">delete</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onSuccess</span> <span class="token punctuation">{</span></span>
<span class="line">        Log<span class="token punctuation">.</span><span class="token function">d</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Post"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"删除成功"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="下一步" tabindex="-1"><a class="header-anchor" href="#下一步"><span>下一步</span></a></h2>
<ul>
<li><RouteLink to="/sdk/kotlin/auth.html">用户认证</RouteLink> - 详细的用户注册、登录、找回密码等功能</li>
<li><RouteLink to="/sdk/kotlin/data.html">数据操作</RouteLink> - 完整的 CRUD 操作和数据管理</li>
<li><RouteLink to="/sdk/kotlin/query.html">数据查询</RouteLink> - 各种查询方式和高级查询</li>
<li><RouteLink to="/sdk/kotlin/relation.html">数据关联</RouteLink> - Pointer 和 Relation 关联</li>
<li><RouteLink to="/sdk/kotlin/file.html">文件管理</RouteLink> - 文件上传和管理</li>
<li><RouteLink to="/sdk/kotlin/realtime.html">数据监听</RouteLink> - WebSocket 实时数据监听</li>
<li><RouteLink to="/sdk/kotlin/geopoint.html">地理位置</RouteLink> - 地理位置查询和距离计算</li>
<li><RouteLink to="/sdk/kotlin/ai.html">AI 服务</RouteLink> - AI 对话和流式响应</li>
</ul>
<h2 id="完整示例" tabindex="-1"><a class="header-anchor" href="#完整示例"><span>完整示例</span></a></h2>
<p>查看 <a href="https://github.com/freelybase/kotlin-sdk" target="_blank" rel="noopener noreferrer">GitHub 仓库<ExternalLinkIcon/></a> 获取完整的示例项目。</p>
</div></template>


