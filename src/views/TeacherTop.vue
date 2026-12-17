<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
// import { teachers } from '../data/teachers'

// 仮:データのファイルができるまでの仮置き
const teachers = [1, 2, 3, 4, 5, 6].map((n) => ({
  id: String(n),
  family: '苗字',
  given: '名前',
  famKana: 'みょうじ',
  givenKana: 'なまえ',
  photo: '',
  birth: '1111年11月11日',
  likes: 'aaa',
  dislikes: 'aaaa',
}))

const route = useRoute()

// 誰のページか:アドレスの ?id=1 から取る。なければ1人目
const id = computed(() => String(route.query.id ?? '1'))
const teacher = computed(() => teachers.find((t) => t.id === id.value))

// タブ。type は ArticleView に渡す「記事の種類」(仮の名前。実際の値に合わせて書き換える)
const tabDefs = [
  { name: '経歴', path: '/career' },
  { name: '活動', path: '/article', type: 'activity' },
  { name: '出版物', path: '/publications' },
  { name: '趣味', path: '/article', type: 'hobby' },
  { name: 'コメント欄', path: '/comments' },
  { name: '本人から一言', path: '/article', type: 'message' },
]
const tabs = computed(() =>
  tabDefs.map((t) => ({
    name: t.name,
    // to: { path: t.path, query: t.type ? { id: id.value, type: t.type } : { id: id.value } },
    to: `/${route.params.id}${t.path}`,
    // 同じ /article でも、type が同じタブだけを選択中にする
    active: route.path === t.path && (!t.type || route.query.type === t.type),
  })),
)
</script>

<template>
  <div class="page">
    <div v-if="teacher" class="profile">
      <div class="p-in">
        <section class="top">
          <div class="p-photo">
            <img v-if="teacher.photo" :src="teacher.photo" alt="" />
          </div>
          <div class="p-text">
            <div class="p-kana">{{ teacher.famKana }} {{ teacher.givenKana }}</div>
            <h1 class="p-name">{{ teacher.family }} {{ teacher.given }}</h1>
            <div class="p-info">
              <div><span class="l">生年月日</span>：{{ teacher.birth }}</div>
              <div><span class="l">好きなもの</span>：{{ teacher.likes }}</div>
              <div><span class="l">嫌いなもの</span>：{{ teacher.dislikes }}</div>
            </div>
          </div>
        </section>

        <!-- スクロールしても画面の上に残るタブ -->
        <nav class="tabs">
          <RouterLink
            v-for="t in tabs"
            :key="t.name"
            :to="t.to"
            class="tab"
            :class="{ 'is-active': t.active }"
          >
            {{ t.name }}
          </RouterLink>
        </nav>

        <!-- 選んだタブのページ(経歴・コメントなど)だけが、ここで入れ替わります -->
        <div class="panel">
          <RouterView :key="route.fullPath" />
        </div>
      </div>
    </div>
  </div>
</template>

<style>
body { margin: 0; }
</style>

<style scoped>
.page {
  --photo: #d9d9d9;
  --ink: #3d3d3d;
  --ink-soft: #555555;
  --ink-info: #777777;
  --rule: #9a9a9a;
  --active: #2b2b2b;
  --edge: #fcf9e9;   /* ヘッダー・両脇の色 */
  --card: #fbfaf6;   /* 中央の板の色 */
  --hover-bg: #f2efe2;
  min-height: 100vh;
  background: var(--edge);
  color: var(--ink);
  font-family: "Noto Sans JP", "Hiragino Sans", "Yu Gothic", "Meiryo", system-ui, sans-serif;
  box-sizing: border-box;
  padding: 40px max(16px, env(safe-area-inset-right, 0px)) 40px max(16px, env(safe-area-inset-left, 0px));
}
.profile {
  container-type: inline-size;
  max-width: 960px;
  margin-inline: auto;
  background: var(--card);
  padding-inline: clamp(16px, 4vw, 48px);
}
.p-in { padding-top: 4.2cqw; }
.top { display: flex; align-items: flex-start; gap: 3.4cqw; }
.p-photo {
  flex: 0 0 30.6%;
  aspect-ratio: 247 / 176;
  background: var(--photo);
  overflow: hidden;
}
.p-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.p-text { min-width: 0; }
.p-kana {
  font-size: max(11px, 1.86cqw);
  font-weight: 700;
  color: var(--ink-soft);
  line-height: 1.3;
  letter-spacing: 0.05em;
}
.p-name {
  margin: 0;
  font-size: max(22px, 4.2cqw);
  font-weight: 900;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.p-info {
  margin-top: 1.6cqw;
  font-size: max(12px, 1.8cqw);
  font-weight: 700;
  color: var(--ink-info);
  line-height: 1.75;
}
.p-info .l { display: inline-block; min-width: 5em; }

/* タブ:スクロールしても上に固定される */
.tabs {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--card); /* 下の内容がタブの後ろに透けないように */
  display: flex;
  margin-top: 3.1cqw;
  box-shadow: inset 0 -2px 0 var(--rule); /* 下の薄い線 */
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.tabs::-webkit-scrollbar { display: none; }
.tab {
  flex: 0 0 auto;
  border-bottom: 3px solid transparent;
  padding: 6px max(10px, 2.2cqw) 9px;
  font-size: max(13px, 2.1cqw);
  font-weight: 700;
  color: var(--ink-soft);
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.15s, color 0.15s, border-color 0.15s;
}
.tab.is-active { color: var(--active); border-bottom-color: var(--active); }
.tab:focus-visible { outline: 3px solid #2f6fdb; outline-offset: -3px; }

/* ホバーしたタブが分かるようにする(タッチ操作の端末では働かない) */
@media (hover: hover) {
  .tab:hover {
    background: var(--hover-bg);
    color: var(--active);
    border-bottom-color: var(--rule);
  }
  .tab.is-active:hover { border-bottom-color: var(--active); }
}

.panel {
  min-height: 40cqw;
  padding: 20px max(10px, 2.2cqw);
  font-size: max(14px, 1.9cqw);
  line-height: 1.8;
  color: var(--ink-soft);
  overflow-wrap: anywhere;
}
</style>
