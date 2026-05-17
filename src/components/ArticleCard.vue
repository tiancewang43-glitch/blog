<template>
  <div class="card" @click="$router.push('/article/' + article.id)">
    <div class="card-body">
      <div class="meta">
        <span class="category">{{ article.category }}</span>
        <span class="date">{{ article.date }}</span>
      </div>
      <h2>{{ article.title }}</h2>
      <p class="summary">{{ article.summary }}</p>
    </div>
    <button class="delete-btn" @click.stop="$emit('delete', article.id)" title="删除">×</button>
  </div>
</template>

<script setup>
defineProps(['article'])
defineEmits(['delete'])
</script>

<style scoped>
.card {
  background: white;
  padding: 20px 24px;
  margin-bottom: 16px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.25s;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.06);
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.15);
}

.card-body {
  flex: 1;
  min-width: 0;
}

.meta {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-bottom: 6px;
}

.category {
  background: #ede9fe;
  color: #7c3aed;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 12px;
}

.date {
  color: #999;
  font-size: 13px;
}

h2 {
  margin: 0 0 8px;
  font-size: 18px;
  color: #1a1a1a;
}

.summary {
  margin: 0;
  color: #666;
  font-size: 14px;
  line-height: 1.6;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.delete-btn {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border: none;
  background: none;
  color: #ccc;
  font-size: 20px;
  cursor: pointer;
  border-radius: 50%;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.delete-btn:hover {
  color: #e53e3e;
  background: #fff5f5;
}
</style>
