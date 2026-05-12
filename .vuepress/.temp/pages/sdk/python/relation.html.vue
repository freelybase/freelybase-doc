<template><div><h1 id="数据关联" tabindex="-1"><a class="header-anchor" href="#数据关联"><span>数据关联</span></a></h1>
<p>FreelyBase 提供 Pointer（一对一、一对多）和 Relation（多对多）两种关联类型。</p>
<h2 id="一对一关联-pointer" tabindex="-1"><a class="header-anchor" href="#一对一关联-pointer"><span>一对一关联（Pointer）</span></a></h2>
<p>定义数据类：</p>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line"><span class="token keyword">from</span> freelybase <span class="token keyword">import</span> FBObject<span class="token punctuation">,</span> FBUser</span>
<span class="line"><span class="token keyword">from</span> typing <span class="token keyword">import</span> Optional</span>
<span class="line"></span>
<span class="line"><span class="token keyword">class</span> <span class="token class-name">AppUser</span><span class="token punctuation">(</span>FBUser<span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    nickname<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">""</span></span>
<span class="line"></span>
<span class="line"><span class="token keyword">class</span> <span class="token class-name">Post</span><span class="token punctuation">(</span>FBObject<span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    table_name <span class="token operator">=</span> <span class="token string">"Post"</span></span>
<span class="line">    title<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">""</span></span>
<span class="line">    author<span class="token punctuation">:</span> Optional<span class="token punctuation">[</span>AppUser<span class="token punctuation">]</span> <span class="token operator">=</span> <span class="token boolean">None</span>  <span class="token comment"># Pointer</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>保存关联：</p>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line"><span class="token comment"># 方式 1：使用完整对象</span></span>
<span class="line">author <span class="token operator">=</span> AppUser<span class="token punctuation">.</span>current_user<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">post <span class="token operator">=</span> Post<span class="token punctuation">(</span>title<span class="token operator">=</span><span class="token string">"我的文章"</span><span class="token punctuation">,</span> author<span class="token operator">=</span>author<span class="token punctuation">)</span></span>
<span class="line">post<span class="token punctuation">.</span>save<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># 方式 2：只设置 object_id</span></span>
<span class="line">author <span class="token operator">=</span> AppUser<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">author<span class="token punctuation">.</span>object_id <span class="token operator">=</span> <span class="token string">"user_object_id"</span></span>
<span class="line">post <span class="token operator">=</span> Post<span class="token punctuation">(</span>title<span class="token operator">=</span><span class="token string">"我的文章"</span><span class="token punctuation">,</span> author<span class="token operator">=</span>author<span class="token punctuation">)</span></span>
<span class="line">post<span class="token punctuation">.</span>save<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>查询时展开关联字段：</p>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line"><span class="token keyword">from</span> freelybase <span class="token keyword">import</span> FBQuery</span>
<span class="line"></span>
<span class="line">posts <span class="token operator">=</span> FBQuery<span class="token punctuation">(</span>Post<span class="token punctuation">)</span><span class="token punctuation">.</span>include<span class="token punctuation">(</span><span class="token string">"author"</span><span class="token punctuation">)</span><span class="token punctuation">.</span>find<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">for</span> post <span class="token keyword">in</span> posts<span class="token punctuation">:</span></span>
<span class="line">    <span class="token keyword">print</span><span class="token punctuation">(</span>post<span class="token punctuation">.</span>author<span class="token punctuation">.</span>nickname<span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="多对多关联-relation" tabindex="-1"><a class="header-anchor" href="#多对多关联-relation"><span>多对多关联（Relation）</span></a></h2>
<p>定义数据类：</p>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line"><span class="token keyword">from</span> typing <span class="token keyword">import</span> List</span>
<span class="line"></span>
<span class="line"><span class="token keyword">class</span> <span class="token class-name">Course</span><span class="token punctuation">(</span>FBObject<span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    table_name <span class="token operator">=</span> <span class="token string">"Course"</span></span>
<span class="line">    name<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">""</span></span>
<span class="line"></span>
<span class="line"><span class="token keyword">class</span> <span class="token class-name">Student</span><span class="token punctuation">(</span>FBObject<span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    table_name <span class="token operator">=</span> <span class="token string">"Student"</span></span>
<span class="line">    name<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">""</span></span>
<span class="line">    courses<span class="token punctuation">:</span> List<span class="token punctuation">[</span>Course<span class="token punctuation">]</span> <span class="token operator">=</span> <span class="token punctuation">[</span><span class="token punctuation">]</span>  <span class="token comment"># Relation</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>保存关联：</p>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line">c1 <span class="token operator">=</span> Course<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">;</span> c1<span class="token punctuation">.</span>object_id <span class="token operator">=</span> <span class="token string">"course_id_1"</span></span>
<span class="line">c2 <span class="token operator">=</span> Course<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">;</span> c2<span class="token punctuation">.</span>object_id <span class="token operator">=</span> <span class="token string">"course_id_2"</span></span>
<span class="line">student <span class="token operator">=</span> Student<span class="token punctuation">(</span>name<span class="token operator">=</span><span class="token string">"张三"</span><span class="token punctuation">,</span> courses<span class="token operator">=</span><span class="token punctuation">[</span>c1<span class="token punctuation">,</span> c2<span class="token punctuation">]</span><span class="token punctuation">)</span></span>
<span class="line">student<span class="token punctuation">.</span>save<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>查询时展开关联字段：</p>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line">students <span class="token operator">=</span> FBQuery<span class="token punctuation">(</span>Student<span class="token punctuation">)</span><span class="token punctuation">.</span>include<span class="token punctuation">(</span><span class="token string">"courses"</span><span class="token punctuation">)</span><span class="token punctuation">.</span>find<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">for</span> student <span class="token keyword">in</span> students<span class="token punctuation">:</span></span>
<span class="line">    <span class="token keyword">for</span> course <span class="token keyword">in</span> student<span class="token punctuation">.</span>courses<span class="token punctuation">:</span></span>
<span class="line">        <span class="token keyword">print</span><span class="token punctuation">(</span>course<span class="token punctuation">.</span>name<span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div></div></template>


