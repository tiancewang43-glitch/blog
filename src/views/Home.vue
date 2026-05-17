<template>
  <div class="layout">
    <div class="content">
      <div class="editor">
        <h2>写新博客</h2>
        <input v-model="title" placeholder="请输入标题" />
        <div class="row">
          <select v-model="category">
            <option value="">选择分类</option>
            <option>前端</option>
            <option>后端</option>
            <option>设计</option>
            <option>生活</option>
            <option>其他</option>
          </select>
          <input v-model="customCategory" placeholder="或输入自定义分类" />
        </div>
        <textarea v-model="content" placeholder="请输入内容（支持 Markdown）"></textarea>
        <button @click="handleAdd">发布</button>
      </div>

      <div v-if="articles.length === 0" class="empty">暂无文章，写一篇吧</div>

      <ArticleCard
        v-for="item in articles"
        :key="item.id"
        :article="item"
        @delete="handleDelete"
      />
    </div>

    <Sidebar />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Sidebar from '../components/Sidebar.vue'
import ArticleCard from '../components/ArticleCard.vue'
import { useArticles } from '../stores/articles.js'

const { articles, add, remove } = useArticles()

const title = ref('')
const content = ref('')
const category = ref('')
const customCategory = ref('')

function handleAdd() {
  if (!title.value || !content.value) {
    alert('请输入标题和内容')
    return
  }
  add({
    title: title.value,
    content: content.value,
    category: customCategory.value || category.value
  })
  title.value = ''
  content.value = ''
  category.value = ''
  customCategory.value = ''
}

function handleDelete(id) {
  if (confirm('确定删除这篇文章吗？')) {
    remove(id)
  }
}
</script>

<style scoped>
.layout {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.content {
  flex: 1;
  min-width: 0;
}

.editor {
  background: white;
  padding: 24px;
  margin-bottom: 24px;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}

.editor h2 {
  margin: 0 0 16px;
  font-size: 18px;
}

.row {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
}

.row select, .row input {
  flex: 1;
}

input, textarea, select {
  width: 100%;
  margin-bottom: 10px;
  padding: 10px 12px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  box-sizing: border-box;
  transition: border-color 0.2s;
}

input:focus, textarea:focus, select:focus {
  outline: none;
  border-color: #667eea;
}

textarea {
  height: 140px;
  resize: vertical;
  font-family: inherit;
}

button {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  border: none;
  padding: 10px 28px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: opacity 0.2s;
}

button:hover {
  opacity: 0.9;
}

.empty {
  text-align: center;
  color: #999;
  padding: 60px 0;
  font-size: 15px;
}

@media (max-width: 768px) {
  .layout {
    flex-direction: column;
  }
  .row {
    flex-direction: column;
  }
}
</style>
