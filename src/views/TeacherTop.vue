<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
// import { teachers } from '../data/teachers.js'


const teachers = ["aaa","aaaa"]

const route = useRoute()
const teacher = computed(() => teachers.find((t) => t.id === route.params.id))


const tabs = computed(() => [
  { name: '経歴', to: `/teacher/${route.params.id}/career` },
  { name: '活動', to: `/teacher/${route.params.id}/activity` },
  { name: '出版物', to: `/teacher/${route.params.id}/publications` },
  { name: '趣味', to: `/teacher/${route.params.id}/hobby` },
  { name: 'コメント欄', to: `/teacher/${route.params.id}/comments` },
  { name: '本人から一言', to: `/teacher/${route.params.id}/message` },
])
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

        <nav class="tabs">
          <RouterLink
            v-for="t in tabs"
            :key="t.name"
            :to="t.to"
            class="tab"
            active-class="is-active"
          >
            {{ t.name }}
          </RouterLink>
        </nav>

        
        <div class="panel">
          <RouterView />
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
  min-height: 100vh;
  background: #fff;
  color: var(--ink);
  font-family: "Noto Sans JP", "Hiragino Sans", "Yu Gothic", "Meiryo", system-ui, sans-serif;
  box-sizing: border-box;
  padding: 0 max(16px, env(safe-area-inset-right, 0px)) 0 max(16px, env(safe-area-inset-left, 0px));
}
.profile { container-type: inline-size; max-width: 960px; margin-inline: auto; }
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

.tabs {
  display: flex;
  margin-top: 3.1cqw;
  border-bottom: 2px solid var(--rule);
  overflow-x: auto;
  scrollbar-width: none;
}
.tabs::-webkit-scrollbar { display: none; }
.tab {
  flex: 0 0 auto;
  border-bottom: 3px solid transparent;
  margin-bottom: -2px;
  padding: 6px max(10px, 2.2cqw) 9px;
  font-size: max(13px, 2.1cqw);
  font-weight: 700;
  color: var(--ink-soft);
  text-decoration: none;
  white-space: nowrap;
}
.tab.is-active { color: var(--active); border-bottom-color: var(--active); }
.panel { min-height: 40cqw; padding-top: 20px; }
</style>