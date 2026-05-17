<template>
  <aside class="sidebar">
    <div class="card about">
      <h3>关于我</h3>
      <p>一名热爱技术的前端开发者，记录学习与思考。</p>
      <div class="stats">
        <div class="stat">
          <span class="num">{{ articles.length }}</span>
          <span class="label">文章</span>
        </div>
        <div class="stat">
          <span class="num">{{ totalViews }}</span>
          <span class="label">阅读</span>
        </div>
      </div>
    </div>

    <div class="card">
      <h3>热门文章</h3>
      <ul v-if="popular.length">
        <li v-for="item in popular" :key="item.id">
          <router-link :to="'/article/' + item.id">{{ item.title }}</router-link>
          <span class="views">{{ item.views }} 阅读</span>
        </li>
      </ul>
      <p v-else class="empty-hint">暂无文章</p>
    </div>

    <div class="card">
      <h3>分类</h3>
      <div class="tags" v-if="categories.length">
        <span v-for="cat in categories" :key="cat.name" class="tag">
          {{ cat.name }} ({{ cat.count }})
        </span>
      </div>
      <p v-else class="empty-hint">暂无分类</p>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useArticles } from '../stores/articles.js'

const { articles, popular } = useArticles()

const totalViews = computed(() => articles.reduce((s, a) => s + (a.views || 0), 0))

const categories = computed(() => {
  const map = {}
  articles.forEach(a => {
    const cat = a.category || '未分类'
    map[cat] = (map[cat] || 0) + 1
  })
  return Object.entries(map).map(([name, count]) => ({ name, count }))
})
</script>

<style scoped>
.sidebar {
  width: 300px;
  flex-shrink: 0;
}

.card {
  background: white;
  padding: 20px;
  margin-bottom: 20px;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.06);
}

.card h3 {
  margin: 0 0 14px;
  font-size: 16px;
  color: #1a1a1a;
  padding-bottom: 10px;
  border-bottom: 2px solid #f0f0f0;
}

.about p {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
  margin: 0 0 16px;
}

.stats {
  display: flex;
  gap: 16px;
}

.stat {
  flex: 1;
  text-align: center;
  background: #f5f7fa;
  padding: 10px;
  border-radius: 8px;
}

.num {
  display: block;
  font-size: 20px;
  font-weight: bold;
  color: #667eea;
}

.label {
  font-size: 12px;
  color: #999;
}

ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

li {
  padding: 8px 0;
  border-bottom: 1px solid #f5f5f5;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

li:last-child {
  border-bottom: none;
}

li a {
  color: #333;
  text-decoration: none;
  font-size: 14px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 180px;
}

li a:hover {
  color: #667eea;
}

.views {
  font-size: 12px;
  color: #bbb;
  flex-shrink: 0;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  background: #f5f3ff;
  color: #7c3aed;
  padding: 4px 12px;
  border-radius: 14px;
  font-size: 13px;
}

.empty-hint {
  color: #ccc;
  font-size: 13px;
  text-align: center;
  padding: 10px 0;
}

@media (max-width: 768px) {
  .sidebar {
    width: 100%;
  }
}
</style>
