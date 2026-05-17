import { reactive, computed } from 'vue'

const STORAGE_KEY = 'blog_articles'

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

const state = reactive({
  list: load()
})

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.list))
}

export function useArticles() {
  const popular = computed(() =>
    [...state.list].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5)
  )

  function add({ title, content, category }) {
    state.list.unshift({
      id: Date.now(),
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
    state.list = state.list.filter(a => a.id !== id)
    save()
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

