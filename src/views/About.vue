<template>
  <div class="about-page">
    <div class="hero">
      <div class="avatar">B</div>
      <h1>关于我</h1>
      <p>一名热爱前端开发的技术人</p>
    </div>

    <div class="section">
      <h2>关于本站</h2>
      <p>这是一个使用 Vue 3 + Vite 构建的极简博客。在这里记录技术学习、项目经验和日常思考。</p>
      <p>博客特性：文章发布、分类管理、Markdown 编辑、本地存储、响应式设计。</p>
    </div>

    <div class="section">
      <h2>技术栈</h2>
      <div class="stack">
        <span>Vue 3</span>
        <span>Vue Router</span>
        <span>Vite</span>
        <span>localStorage</span>
      </div>
    </div>

    <div class="section">
      <h2>联系方式</h2>
      <p>GitHub: <a href="#">github.com/example</a></p>
      <p>Email: example@blog.dev</p>
    </div>
  </div>
</template>

<style scoped>
.about-page {
  max-width: 700px;
}

.hero {
  text-align: center;
  padding: 40px 0;
  background: white;
  border-radius: 12px;
  margin-bottom: 24px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.06);
}

.avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  font-size: 32px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
}

.hero h1 {
  margin: 0 0 8px;
  font-size: 24px;
  color: #1a1a1a;
}

.hero p {
  color: #888;
  margin: 0;
}

.section {
  background: white;
  padding: 24px;
  margin-bottom: 20px;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.06);
}

.section h2 {
  margin: 0 0 14px;
  font-size: 18px;
  color: #1a1a1a;
  padding-bottom: 10px;
  border-bottom: 2px solid #f0f0f0;
}

.section p {
  color: #555;
  line-height: 1.8;
  margin: 0 0 8px;
  font-size: 14px;
}

.stack {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.stack span {
  background: #ede9fe;
  color: #7c3aed;
  padding: 6px 16px;
  border-radius: 16px;
  font-size: 14px;
}

a {
  color: #667eea;
}
</style>
