import { reactive, computed } from 'vue'

const STORAGE_KEY = 'blog_articles'

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch (e) {
    console.error('加载文章失败:', e)
    return []
  }
}

const state = reactive({
  list: load()
})

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.list))
  } catch (e) {
    console.error('保存文章失败:', e)
    alert('保存失败，可能是存储空间不足，请清理一些文章后重试')
  }
}

export function useArticles() {
  const popular = computed(() =>
    [...state.list].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5)
  )

  function add({ title, content, category }) {
    state.list.unshift({
      id: Date.now() + Math.random(),
      title,
      content,
      category: category || '未分类',
      summary: content.slice(0, 100),
      views: 0,
      date: new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })
    })
    save()
  }

  function remove(id) {
    const idx = state.list.findIndex(a => a.id === id)
    if (idx !== -1) {
      state.list.splice(idx, 1)
      save()
    }
  }

  function getById(id) {
    const article = state.list.find(a => a.id === Number(id))
    if (article) {
      article.views++
      save()
    }
    return article
  }

  return { articles: state.list, popular, add, remove, getById }
}
