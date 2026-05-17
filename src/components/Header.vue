<template>
  <header class="header">
    <router-link to="/" class="logo">我的博客</router-link>
    <nav>
      <router-link to="/">首页</router-link>
      <router-link to="/about">关于</router-link>
    </nav>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 40px;
  height: 60px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  margin-bottom: 24px;
}

.logo {
  color: white;
  font-size: 20px;
  font-weight: bold;
  text-decoration: none;
}

nav a {
  margin-left: 28px;
  color: rgba(255,255,255,0.85);
  text-decoration: none;
  font-size: 15px;
  transition: color 0.2s;
}

nav a:hover, nav a.router-link-active {
  color: white;
}

@media (max-width: 768px) {
  .header {
    padding: 0 20px;
  }
}
</style>
