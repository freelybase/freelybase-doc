<template><div><h1 id="android-kotlin-sdk" tabindex="-1"><a class="header-anchor" href="#android-kotlin-sdk"><span>Android Kotlin SDK</span></a></h1>
<h2 id="安装" tabindex="-1"><a class="header-anchor" href="#安装"><span>安装</span></a></h2>
<p>在 <code v-pre>settings.gradle.kts</code> 中引入本地模块，或将 library 打包为 AAR 后引入。</p>
<h2 id="初始化" tabindex="-1"><a class="header-anchor" href="#初始化"><span>初始化</span></a></h2>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token comment">// Application.onCreate()</span></span>
<span class="line">FreelyBase<span class="token punctuation">.</span><span class="token function">initialize</span><span class="token punctuation">(</span></span>
<span class="line">    context <span class="token operator">=</span> <span class="token keyword">this</span><span class="token punctuation">,</span></span>
<span class="line">    appId <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"your_app_id"</span></span><span class="token punctuation">,</span></span>
<span class="line">    baseUrl <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"https://www.freelybase.com/api"</span></span></span>
<span class="line"><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><hr>
<h2 id="用户系统-fbuser" tabindex="-1"><a class="header-anchor" href="#用户系统-fbuser"><span>用户系统（FBUser）</span></a></h2>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token comment">// 发送验证码</span></span>
<span class="line">FBUser<span class="token punctuation">.</span><span class="token function">sendEmailCode</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"user@example.com"</span></span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 注册</span></span>
<span class="line"><span class="token keyword">val</span> user <span class="token operator">=</span> <span class="token function">AppUser</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">apply</span> <span class="token punctuation">{</span></span>
<span class="line">    email <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"user@example.com"</span></span></span>
<span class="line">    password <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"password"</span></span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line">user<span class="token punctuation">.</span><span class="token function">signUpByEmail</span><span class="token punctuation">(</span>emailCode <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"123456"</span></span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 登录（返回基础 FBUser）</span></span>
<span class="line"><span class="token keyword">val</span> user <span class="token operator">=</span> FBUser<span class="token punctuation">.</span><span class="token function">login</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"user@example.com"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"password"</span></span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 登录（返回自定义子类）</span></span>
<span class="line"><span class="token keyword">val</span> user <span class="token operator">=</span> FBUser<span class="token punctuation">.</span>loginAs<span class="token operator">&lt;</span>AppUser<span class="token operator">></span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"user@example.com"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"password"</span></span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 获取当前用户（从缓存，无网络）</span></span>
<span class="line"><span class="token keyword">val</span> user <span class="token operator">=</span> FBUser<span class="token punctuation">.</span><span class="token function">restoreCurrentUser</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 登出</span></span>
<span class="line">FBUser<span class="token punctuation">.</span><span class="token function">logout</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h3 id="自定义用户类" tabindex="-1"><a class="header-anchor" href="#自定义用户类"><span>自定义用户类</span></a></h3>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">class</span> AppUser <span class="token operator">:</span> <span class="token function">FBUser</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">var</span> nickname<span class="token operator">:</span> String <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">""</span></span></span>
<span class="line">    <span class="token keyword">var</span> avatar<span class="token operator">:</span> String <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">""</span></span></span>
<span class="line">    <span class="token keyword">var</span> age<span class="token operator">:</span> Int <span class="token operator">=</span> <span class="token number">0</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><hr>
<h2 id="数据对象-fbobject" tabindex="-1"><a class="header-anchor" href="#数据对象-fbobject"><span>数据对象（FBObject）</span></a></h2>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token comment">// 定义数据类</span></span>
<span class="line"><span class="token keyword">class</span> <span class="token function">Post</span><span class="token punctuation">(</span></span>
<span class="line">    <span class="token keyword">var</span> title<span class="token operator">:</span> String <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">""</span></span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token keyword">var</span> count<span class="token operator">:</span> Int <span class="token operator">=</span> <span class="token number">0</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token keyword">var</span> image<span class="token operator">:</span> FBFile<span class="token operator">?</span> <span class="token operator">=</span> <span class="token keyword">null</span><span class="token punctuation">,</span></span>
<span class="line"></span>
<span class="line">    <span class="token annotation builtin">@Pointer</span></span>
<span class="line">    <span class="token keyword">var</span> author<span class="token operator">:</span> AppUser<span class="token operator">?</span> <span class="token operator">=</span> <span class="token keyword">null</span><span class="token punctuation">,</span></span>
<span class="line"></span>
<span class="line">    <span class="token annotation builtin">@Relation</span></span>
<span class="line">    <span class="token keyword">var</span> likes<span class="token operator">:</span> MutableList<span class="token operator">&lt;</span>AppUser<span class="token operator">></span> <span class="token operator">=</span> <span class="token function">mutableListOf</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">,</span></span>
<span class="line"><span class="token punctuation">)</span> <span class="token operator">:</span> <span class="token function">FBObject</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"Post"</span></span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 新增</span></span>
<span class="line"><span class="token keyword">val</span> post <span class="token operator">=</span> <span class="token function">Post</span><span class="token punctuation">(</span>title <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"Hello"</span></span><span class="token punctuation">,</span> count <span class="token operator">=</span> <span class="token number">1</span><span class="token punctuation">)</span></span>
<span class="line">post<span class="token punctuation">.</span><span class="token function">save</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 更新</span></span>
<span class="line">post<span class="token punctuation">.</span>title <span class="token operator">=</span> <span class="token string-literal singleline"><span class="token string">"Updated"</span></span></span>
<span class="line">post<span class="token punctuation">.</span><span class="token function">update</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 删除</span></span>
<span class="line">post<span class="token punctuation">.</span><span class="token function">delete</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 获取最新数据</span></span>
<span class="line">post<span class="token punctuation">.</span><span class="token function">fetch</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><hr>
<h2 id="查询-fbquery" tabindex="-1"><a class="header-anchor" href="#查询-fbquery"><span>查询（FBQuery）</span></a></h2>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token comment">// 基础查询</span></span>
<span class="line"><span class="token keyword">val</span> posts <span class="token operator">=</span> FBQuery<span class="token operator">&lt;</span>Post<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">equalTo</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"active"</span></span><span class="token punctuation">,</span> <span class="token boolean">true</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">greaterThan</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"count"</span></span><span class="token punctuation">,</span> <span class="token number">0</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">orderByDesc</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"createdAt"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">limit</span><span class="token punctuation">(</span><span class="token number">20</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">find</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 分页</span></span>
<span class="line"><span class="token keyword">val</span> page1 <span class="token operator">=</span> FBQuery<span class="token operator">&lt;</span>Post<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">page</span><span class="token punctuation">(</span><span class="token number">1</span><span class="token punctuation">,</span> pageSize <span class="token operator">=</span> <span class="token number">20</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">find</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 模糊查询</span></span>
<span class="line"><span class="token keyword">val</span> posts <span class="token operator">=</span> FBQuery<span class="token operator">&lt;</span>Post<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">contains</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"title"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"Hello"</span></span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">find</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 时间查询</span></span>
<span class="line"><span class="token keyword">val</span> posts <span class="token operator">=</span> FBQuery<span class="token operator">&lt;</span>Post<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">after</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"createdAt"</span></span><span class="token punctuation">,</span> yesterday<span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">before</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"createdAt"</span></span><span class="token punctuation">,</span> now<span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">find</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 数组查询</span></span>
<span class="line"><span class="token keyword">val</span> posts <span class="token operator">=</span> FBQuery<span class="token operator">&lt;</span>Post<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">containedIn</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"status"</span></span><span class="token punctuation">,</span> <span class="token function">listOf</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"active"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"featured"</span></span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">find</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 复合查询（OR）</span></span>
<span class="line"><span class="token keyword">val</span> posts <span class="token operator">=</span> FBQuery<span class="token operator">&lt;</span>Post<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">equalTo</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"active"</span></span><span class="token punctuation">,</span> <span class="token boolean">true</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">or</span> <span class="token punctuation">{</span> <span class="token function">equalTo</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"featured"</span></span><span class="token punctuation">,</span> <span class="token boolean">true</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">greaterThan</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"count"</span></span><span class="token punctuation">,</span> <span class="token number">100</span><span class="token punctuation">)</span> <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">find</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 关联查询（展开 Pointer/Relation）</span></span>
<span class="line"><span class="token keyword">val</span> posts <span class="token operator">=</span> FBQuery<span class="token operator">&lt;</span>Post<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">include</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"author"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"likes"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">find</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 子查询</span></span>
<span class="line"><span class="token keyword">val</span> activeUsers <span class="token operator">=</span> FBQuery<span class="token operator">&lt;</span>AppUser<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">equalTo</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"active"</span></span><span class="token punctuation">,</span> <span class="token boolean">true</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">val</span> posts <span class="token operator">=</span> FBQuery<span class="token operator">&lt;</span>Post<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">matchesQuery</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"author"</span></span><span class="token punctuation">,</span> activeUsers<span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">find</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 统计</span></span>
<span class="line"><span class="token keyword">val</span> total <span class="token operator">=</span> FBQuery<span class="token operator">&lt;</span>Post<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">equalTo</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"active"</span></span><span class="token punctuation">,</span> <span class="token boolean">true</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">count</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 查询特定字段</span></span>
<span class="line"><span class="token keyword">val</span> posts <span class="token operator">=</span> FBQuery<span class="token operator">&lt;</span>Post<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">select</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"title"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"count"</span></span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">find</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 缓存查询</span></span>
<span class="line"><span class="token keyword">val</span> posts <span class="token operator">=</span> FBQuery<span class="token operator">&lt;</span>Post<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">equalTo</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"active"</span></span><span class="token punctuation">,</span> <span class="token boolean">true</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">cachePolicy</span><span class="token punctuation">(</span>CachePolicy<span class="token punctuation">.</span>CACHE_ELSE_NETWORK<span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">maxCacheAge</span><span class="token punctuation">(</span><span class="token number">5</span> <span class="token operator">*</span> <span class="token number">60</span> <span class="token operator">*</span> <span class="token number">1000</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">find</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 清除缓存</span></span>
<span class="line">FreelyBase<span class="token punctuation">.</span><span class="token function">clearQueryCache</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><hr>
<h2 id="文件管理-fbfile" tabindex="-1"><a class="header-anchor" href="#文件管理-fbfile"><span>文件管理（FBFile）</span></a></h2>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token comment">// 上传 Uri</span></span>
<span class="line"><span class="token keyword">val</span> file <span class="token operator">=</span> FBFile<span class="token punctuation">.</span><span class="token function">upload</span><span class="token punctuation">(</span>contentResolver<span class="token punctuation">,</span> uri<span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 上传本地文件</span></span>
<span class="line"><span class="token keyword">val</span> file <span class="token operator">=</span> FBFile<span class="token punctuation">.</span><span class="token function">upload</span><span class="token punctuation">(</span>localFile<span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 上传字节数组</span></span>
<span class="line"><span class="token keyword">val</span> file <span class="token operator">=</span> FBFile<span class="token punctuation">.</span><span class="token function">upload</span><span class="token punctuation">(</span>bytes<span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"photo.jpg"</span></span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 存入数据对象</span></span>
<span class="line">post<span class="token punctuation">.</span>image <span class="token operator">=</span> file</span>
<span class="line">post<span class="token punctuation">.</span><span class="token function">save</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 获取 URL</span></span>
<span class="line"><span class="token function">println</span><span class="token punctuation">(</span>post<span class="token punctuation">.</span>image<span class="token operator">?</span><span class="token punctuation">.</span>url<span class="token punctuation">)</span>   <span class="token comment">// 完整 URL</span></span>
<span class="line"><span class="token function">println</span><span class="token punctuation">(</span>post<span class="token punctuation">.</span>image<span class="token operator">?</span><span class="token punctuation">.</span>path<span class="token punctuation">)</span>  <span class="token comment">// 相对路径</span></span>
<span class="line"><span class="token function">println</span><span class="token punctuation">(</span>post<span class="token punctuation">.</span>image<span class="token operator">?</span><span class="token punctuation">.</span>name<span class="token punctuation">)</span>  <span class="token comment">// 文件名</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><hr>
<h2 id="实时监听-fblivequery" tabindex="-1"><a class="header-anchor" href="#实时监听-fblivequery"><span>实时监听（FBLiveQuery）</span></a></h2>
<div class="language-kotlin line-numbers-mode" data-highlighter="prismjs" data-ext="kt" data-title="kt"><pre v-pre><code><span class="line"><span class="token keyword">val</span> liveQuery <span class="token operator">=</span> FBLiveQuery<span class="token operator">&lt;</span>Post<span class="token operator">></span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">whereEqualTo</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"roomId"</span></span><span class="token punctuation">,</span> <span class="token string-literal singleline"><span class="token string">"room_001"</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onConnected</span> <span class="token punctuation">{</span> <span class="token function">log</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"已连接"</span></span><span class="token punctuation">)</span> <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onDisconnected</span> <span class="token punctuation">{</span> <span class="token function">log</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"已断开"</span></span><span class="token punctuation">)</span> <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">onError</span> <span class="token punctuation">{</span> e <span class="token operator">-></span> <span class="token function">log</span><span class="token punctuation">(</span><span class="token string-literal singleline"><span class="token string">"错误: </span><span class="token interpolation"><span class="token interpolation-punctuation punctuation">${</span><span class="token expression">e<span class="token punctuation">.</span>message</span><span class="token interpolation-punctuation punctuation">}</span></span><span class="token string">"</span></span><span class="token punctuation">)</span> <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">on</span><span class="token punctuation">(</span>FBLiveQuery<span class="token punctuation">.</span>Event<span class="token punctuation">.</span>CREATED<span class="token punctuation">)</span> <span class="token punctuation">{</span> post <span class="token operator">-></span></span>
<span class="line">        runOnUiThread <span class="token punctuation">{</span> <span class="token function">addItem</span><span class="token punctuation">(</span>post<span class="token punctuation">)</span> <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">on</span><span class="token punctuation">(</span>FBLiveQuery<span class="token punctuation">.</span>Event<span class="token punctuation">.</span>UPDATED<span class="token punctuation">)</span> <span class="token punctuation">{</span> post <span class="token operator">-></span></span>
<span class="line">        runOnUiThread <span class="token punctuation">{</span> <span class="token function">updateItem</span><span class="token punctuation">(</span>post<span class="token punctuation">)</span> <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">on</span><span class="token punctuation">(</span>FBLiveQuery<span class="token punctuation">.</span>Event<span class="token punctuation">.</span>DELETED<span class="token punctuation">)</span> <span class="token punctuation">{</span> post <span class="token operator">-></span></span>
<span class="line">        runOnUiThread <span class="token punctuation">{</span> <span class="token function">removeItem</span><span class="token punctuation">(</span>post<span class="token punctuation">.</span>objectId<span class="token punctuation">)</span> <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">liveQuery<span class="token punctuation">.</span><span class="token function">subscribe</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 销毁时</span></span>
<span class="line"><span class="token keyword">override</span> <span class="token keyword">fun</span> <span class="token function">onDestroy</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">super</span><span class="token punctuation">.</span><span class="token function">onDestroy</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    liveQuery<span class="token punctuation">.</span><span class="token function">unsubscribe</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><hr>
<h2 id="数据类型对照" tabindex="-1"><a class="header-anchor" href="#数据类型对照"><span>数据类型对照</span></a></h2>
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
<td><code v-pre>var count: Int = 0</code></td>
</tr>
<tr>
<td><code v-pre>Boolean</code></td>
<td><code v-pre>var active: Boolean = false</code></td>
</tr>
<tr>
<td><code v-pre>Array</code></td>
<td><code v-pre>var tags: MutableList&lt;String&gt; = mutableListOf()</code></td>
</tr>
<tr>
<td><code v-pre>Object</code></td>
<td><code v-pre>var meta: MyData? = null</code>（data class）</td>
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


