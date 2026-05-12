<template><div><h1 id="python-快速开始" tabindex="-1"><a class="header-anchor" href="#python-快速开始"><span>Python 快速开始</span></a></h1>
<h2 id="安装" tabindex="-1"><a class="header-anchor" href="#安装"><span>安装</span></a></h2>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh" data-title="sh"><pre v-pre><code><span class="line">pip <span class="token function">install</span> requests</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><p>将 <code v-pre>freelybase.py</code> 放入项目目录，或直接 import。</p>
<h2 id="初始化" tabindex="-1"><a class="header-anchor" href="#初始化"><span>初始化</span></a></h2>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line"><span class="token keyword">from</span> freelybase <span class="token keyword">import</span> FreelyBase<span class="token punctuation">,</span> Query</span>
<span class="line"></span>
<span class="line">fb <span class="token operator">=</span> FreelyBase<span class="token punctuation">(</span></span>
<span class="line">    base_url<span class="token operator">=</span><span class="token string">"https://www.freelybase.com/api"</span><span class="token punctuation">,</span></span>
<span class="line">    app_id<span class="token operator">=</span><span class="token string">"your_app_id"</span></span>
<span class="line"><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="基本用法" tabindex="-1"><a class="header-anchor" href="#基本用法"><span>基本用法</span></a></h2>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line"><span class="token comment"># 发送验证码</span></span>
<span class="line">fb<span class="token punctuation">.</span>send_email_code<span class="token punctuation">(</span><span class="token string">"user@example.com"</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># 注册</span></span>
<span class="line">result <span class="token operator">=</span> fb<span class="token punctuation">.</span>register<span class="token punctuation">(</span><span class="token string">"user@example.com"</span><span class="token punctuation">,</span> <span class="token string">"password123"</span><span class="token punctuation">,</span> email_code<span class="token operator">=</span><span class="token string">"123456"</span><span class="token punctuation">)</span></span>
<span class="line">token <span class="token operator">=</span> result<span class="token punctuation">[</span><span class="token string">"access_token"</span><span class="token punctuation">]</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># 登录</span></span>
<span class="line">result <span class="token operator">=</span> fb<span class="token punctuation">.</span>login<span class="token punctuation">(</span><span class="token string">"user@example.com"</span><span class="token punctuation">,</span> <span class="token string">"password123"</span><span class="token punctuation">)</span></span>
<span class="line">fb<span class="token punctuation">.</span>set_token<span class="token punctuation">(</span>result<span class="token punctuation">[</span><span class="token string">"access_token"</span><span class="token punctuation">]</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># 新增数据</span></span>
<span class="line">post <span class="token operator">=</span> fb<span class="token punctuation">.</span>create<span class="token punctuation">(</span><span class="token string">"Post"</span><span class="token punctuation">,</span> <span class="token punctuation">{</span><span class="token string">"title"</span><span class="token punctuation">:</span> <span class="token string">"Hello"</span><span class="token punctuation">,</span> <span class="token string">"count"</span><span class="token punctuation">:</span> <span class="token number">1</span><span class="token punctuation">,</span> <span class="token string">"active"</span><span class="token punctuation">:</span> <span class="token boolean">True</span><span class="token punctuation">}</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">print</span><span class="token punctuation">(</span>post<span class="token punctuation">[</span><span class="token string">"object_id"</span><span class="token punctuation">]</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># 查询</span></span>
<span class="line">q <span class="token operator">=</span> Query<span class="token punctuation">(</span><span class="token string">"Post"</span><span class="token punctuation">)</span><span class="token punctuation">.</span>equal_to<span class="token punctuation">(</span><span class="token string">"active"</span><span class="token punctuation">,</span> <span class="token boolean">True</span><span class="token punctuation">)</span><span class="token punctuation">.</span>order_by<span class="token punctuation">(</span><span class="token string">"-created_at"</span><span class="token punctuation">)</span><span class="token punctuation">.</span>limit<span class="token punctuation">(</span><span class="token number">20</span><span class="token punctuation">)</span></span>
<span class="line">results <span class="token operator">=</span> fb<span class="token punctuation">.</span>find<span class="token punctuation">(</span>q<span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># 更新</span></span>
<span class="line">fb<span class="token punctuation">.</span>update<span class="token punctuation">(</span><span class="token string">"Post"</span><span class="token punctuation">,</span> post<span class="token punctuation">[</span><span class="token string">"object_id"</span><span class="token punctuation">]</span><span class="token punctuation">,</span> <span class="token punctuation">{</span><span class="token string">"count"</span><span class="token punctuation">:</span> <span class="token number">2</span><span class="token punctuation">}</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># 删除</span></span>
<span class="line">fb<span class="token punctuation">.</span>delete<span class="token punctuation">(</span><span class="token string">"Post"</span><span class="token punctuation">,</span> post<span class="token punctuation">[</span><span class="token string">"object_id"</span><span class="token punctuation">]</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="加密版本" tabindex="-1"><a class="header-anchor" href="#加密版本"><span>加密版本</span></a></h2>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line"><span class="token keyword">from</span> freelybase <span class="token keyword">import</span> EncryptedFreelyBase</span>
<span class="line"></span>
<span class="line">fb <span class="token operator">=</span> EncryptedFreelyBase<span class="token punctuation">(</span></span>
<span class="line">    base_url<span class="token operator">=</span><span class="token string">"https://www.freelybase.com/api"</span><span class="token punctuation">,</span></span>
<span class="line">    app_id<span class="token operator">=</span><span class="token string">"your_app_id"</span></span>
<span class="line"><span class="token punctuation">)</span></span>
<span class="line">fb<span class="token punctuation">.</span>init_encryption<span class="token punctuation">(</span><span class="token punctuation">)</span>  <span class="token comment"># 拉取公钥，只需调用一次</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># 之后所有 POST/PUT/PATCH/DELETE 请求自动加密</span></span>
<span class="line">result <span class="token operator">=</span> fb<span class="token punctuation">.</span>login<span class="token punctuation">(</span><span class="token string">"user@example.com"</span><span class="token punctuation">,</span> <span class="token string">"password123"</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div></div></template>


