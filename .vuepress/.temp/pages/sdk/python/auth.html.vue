<template><div><h1 id="用户系统" tabindex="-1"><a class="header-anchor" href="#用户系统"><span>用户系统</span></a></h1>
<h2 id="发送验证码" tabindex="-1"><a class="header-anchor" href="#发送验证码"><span>发送验证码</span></a></h2>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line"><span class="token comment"># 邮箱验证码</span></span>
<span class="line">fb<span class="token punctuation">.</span>send_email_code<span class="token punctuation">(</span><span class="token string">"user@example.com"</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># 短信验证码</span></span>
<span class="line">fb<span class="token punctuation">.</span>send_sms_code<span class="token punctuation">(</span><span class="token string">"13800138000"</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="注册" tabindex="-1"><a class="header-anchor" href="#注册"><span>注册</span></a></h2>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line"><span class="token comment"># 邮箱注册</span></span>
<span class="line">result <span class="token operator">=</span> fb<span class="token punctuation">.</span>register<span class="token punctuation">(</span></span>
<span class="line">    email<span class="token operator">=</span><span class="token string">"user@example.com"</span><span class="token punctuation">,</span></span>
<span class="line">    password<span class="token operator">=</span><span class="token string">"password123"</span><span class="token punctuation">,</span></span>
<span class="line">    email_code<span class="token operator">=</span><span class="token string">"123456"</span><span class="token punctuation">,</span></span>
<span class="line">    username<span class="token operator">=</span><span class="token string">"可选"</span></span>
<span class="line"><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># 手机号注册</span></span>
<span class="line">result <span class="token operator">=</span> fb<span class="token punctuation">.</span>register_by_sms<span class="token punctuation">(</span></span>
<span class="line">    phone<span class="token operator">=</span><span class="token string">"13800138000"</span><span class="token punctuation">,</span></span>
<span class="line">    password<span class="token operator">=</span><span class="token string">"password123"</span><span class="token punctuation">,</span></span>
<span class="line">    sms_code<span class="token operator">=</span><span class="token string">"123456"</span></span>
<span class="line"><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># result 结构</span></span>
<span class="line"><span class="token comment"># {</span></span>
<span class="line"><span class="token comment">#   "access_token": "eyJ...",</span></span>
<span class="line"><span class="token comment">#   "user": { "object_id": "...", "username": "...", "email": "..." }</span></span>
<span class="line"><span class="token comment"># }</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="登录" tabindex="-1"><a class="header-anchor" href="#登录"><span>登录</span></a></h2>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line"><span class="token comment"># 账号密码登录</span></span>
<span class="line">result <span class="token operator">=</span> fb<span class="token punctuation">.</span>login<span class="token punctuation">(</span><span class="token string">"user@example.com"</span><span class="token punctuation">,</span> <span class="token string">"password123"</span><span class="token punctuation">)</span></span>
<span class="line">fb<span class="token punctuation">.</span>set_token<span class="token punctuation">(</span>result<span class="token punctuation">[</span><span class="token string">"access_token"</span><span class="token punctuation">]</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># 邮箱验证码登录</span></span>
<span class="line">result <span class="token operator">=</span> fb<span class="token punctuation">.</span>login_with_email_code<span class="token punctuation">(</span><span class="token string">"user@example.com"</span><span class="token punctuation">,</span> <span class="token string">"123456"</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># 手机号验证码登录</span></span>
<span class="line">result <span class="token operator">=</span> fb<span class="token punctuation">.</span>login_with_sms_code<span class="token punctuation">(</span><span class="token string">"13800138000"</span><span class="token punctuation">,</span> <span class="token string">"123456"</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="获取当前用户" tabindex="-1"><a class="header-anchor" href="#获取当前用户"><span>获取当前用户</span></a></h2>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line">user <span class="token operator">=</span> fb<span class="token punctuation">.</span>get_current_user<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">print</span><span class="token punctuation">(</span>user<span class="token punctuation">[</span><span class="token string">"username"</span><span class="token punctuation">]</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="修改用户信息" tabindex="-1"><a class="header-anchor" href="#修改用户信息"><span>修改用户信息</span></a></h2>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line">fb<span class="token punctuation">.</span>update_profile<span class="token punctuation">(</span>username<span class="token operator">=</span><span class="token string">"new_name"</span><span class="token punctuation">,</span> email<span class="token operator">=</span><span class="token string">"new@example.com"</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h2 id="修改密码" tabindex="-1"><a class="header-anchor" href="#修改密码"><span>修改密码</span></a></h2>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line">fb<span class="token punctuation">.</span>change_password<span class="token punctuation">(</span><span class="token string">"old_password"</span><span class="token punctuation">,</span> <span class="token string">"new_password"</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h2 id="重置密码" tabindex="-1"><a class="header-anchor" href="#重置密码"><span>重置密码</span></a></h2>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py" data-title="py"><pre v-pre><code><span class="line">fb<span class="token punctuation">.</span>reset_password<span class="token punctuation">(</span></span>
<span class="line">    email<span class="token operator">=</span><span class="token string">"user@example.com"</span><span class="token punctuation">,</span></span>
<span class="line">    email_code<span class="token operator">=</span><span class="token string">"123456"</span><span class="token punctuation">,</span></span>
<span class="line">    new_password<span class="token operator">=</span><span class="token string">"new_password"</span></span>
<span class="line"><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div></div></template>


