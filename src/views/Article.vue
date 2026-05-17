<template>
  <div class="article-page">
    <div v-if="!article" class="not-found">
      <h2>文章不存在</h2>
      <router-link to="/">← 返回首页</router-link>
    </div>

    <template v-else>
      <router-link to="/" class="back">← 返回首页</router-link>
      <div class="article">
        <div class="meta">
          <span class="category">{{ article.category }}</span>
          <span class="date">{{ article.date }}</span>
          <span class="views">{{ article.views }} 次阅读</span>
        </div>
        <h1>{{ article.title }}</h1>
        <div class="content" v-html="rendered"></div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useArticles } from '../stores/articles.js'

const route = useRoute()
const { getById } = useArticles()
const article = computed(() => getById(route.params.id))

function renderMarkdown(text) {
  if (!text) return ''
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2" />')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>')
    .replace(/^/, '<p>')
    .replace(/$/, '</p>')
}

const rendered = computed(() => {
  if (!article.value) return ''
  return renderMarkdown(article.value.content)
})
</script>

<style scoped>
.article-page {
  max-width: 800px;
}

.back {
  display: inline-block;
  color: #667eea;
  text-decoration: none;
  margin-bottom: 20px;
  font-size: 14px;
}

.back:hover {
  text-decoration: underline;
}

.not-found {
  text-align: center;
  padding: 80px 0;
}

.article {
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}

.meta {
  display: flex;
  gap: 16px;
  align-items: center;
  margin-bottom: 20px;
}

.category {
  background: #ede9fe;
  color: #7c3aed;
  padding: 3px 12px;
  border-radius: 12px;
  font-size: 13px;
}

.date, .views {
  color: #999;
  font-size: 13px;
}

h1 {
  font-size: 28px;
  margin: 0 0 30px;
  color: #1a1a1a;
}

.content :deep(h2) {
  font-size: 22px;
  margin: 28px 0 14px;
  color: #333;
}

.content :deep(h3) {
  font-size: 18px;
  margin: 24px 0 12px;
  color: #444;
}

.content :deep(p) {
  line-height: 1.9;
  margin: 0 0 16px;
  color: #444;
  font-size: 15px;
}

.content :deep(code) {
  background: #f5f5f5;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 13px;
  color: #e53e3e;
}

.content :deep(strong) {
  color: #1a1a1a;
}

.content :deep(li) {
  margin: 6px 0;
  color: #444;
  line-height: 1.8;
}

.content :deep(img) {
  max-width: 100%;
  border-radius: 8px;
  margin: 16px 0;
}

.content :deep(a) {
  color: #667eea;
}

@media (max-width: 768px) {
  .article {
    padding: 20px;
  }
}
</style>
