<template><div><h1 id="介绍" tabindex="-1"><a class="header-anchor" href="#介绍"><span>介绍</span></a></h1>
<p>FreelyBase 是一个轻量级后端数据服务平台（类似 LeanCloud、Firebase），提供数据存储、用户系统、文件管理、实时监听等能力，让你无需搭建后端即可快速开发应用。</p>
<h2 id="核心概念" tabindex="-1"><a class="header-anchor" href="#核心概念"><span>核心概念</span></a></h2>
<h3 id="应用-application" tabindex="-1"><a class="header-anchor" href="#应用-application"><span>应用（Application）</span></a></h3>
<p>在控制台创建应用后，会获得唯一的 <code v-pre>app_id</code>。所有应用端 API 均以此为命名空间隔离。</p>
<h3 id="数据表-class" tabindex="-1"><a class="header-anchor" href="#数据表-class"><span>数据表（Class）</span></a></h3>
<p>数据以表为单位组织，每张表可自定义列（字段）。系统自动为每行数据生成：</p>
<ul>
<li><code v-pre>object_id</code>：10 位十六进制唯一标识</li>
<li><code v-pre>created_at</code>：创建时间</li>
<li><code v-pre>updated_at</code>：最后更新时间</li>
</ul>
<h3 id="用户-user" tabindex="-1"><a class="header-anchor" href="#用户-user"><span>用户（_User）</span></a></h3>
<p>每个应用创建时自动生成 <code v-pre>_User</code> 表，包含 <code v-pre>username</code>、<code v-pre>password</code>、<code v-pre>email</code>、<code v-pre>mobile</code> 四个默认字段。</p>
<h2 id="请求地址" tabindex="-1"><a class="header-anchor" href="#请求地址"><span>请求地址</span></a></h2>
<div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text" data-title="text"><pre v-pre><code><span class="line">Base URL: https://www.freelybase.com/api</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><p>所有应用端 API 均以 <code v-pre>/public/apps/{app_id}/</code> 为前缀。</p>
<h2 id="鉴权" tabindex="-1"><a class="header-anchor" href="#鉴权"><span>鉴权</span></a></h2>
<p>应用端请求需在 Header 中携带 Bearer Token：</p>
<div class="language-http line-numbers-mode" data-highlighter="prismjs" data-ext="http" data-title="http"><pre v-pre><code><span class="line"><span class="token header"><span class="token header-name keyword">Authorization</span><span class="token punctuation">:</span> <span class="token header-value">Bearer &lt;access_token></span></span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><p>Token 通过注册或登录接口获取，有效期 30 天。</p>
</div></template>


