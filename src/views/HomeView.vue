<script setup lang="ts">
// import { teachers } from '../data/teachers'

// 仮:データのファイルができるまでの仮置き
const teachers = [1, 2, 3, 4, 5, 6].map((n) => ({
  id: String(n),
  family: '苗字',
  given: '名前',
  famKana: 'みょうじ',
  givenKana: 'なまえ',
  photo: '',
}))
</script>

<template>
  <div class="page">
    <div class="grid">
      <RouterLink
        v-for="t in teachers"
        :key="t.id"
        to="/teacher-top"
        class="card"
      >
        <div class="c-in">
          <div class="c-photo">
            <img v-if="t.photo" :src="t.photo" alt="" />
            <template v-else>写真</template>
          </div>
          <div class="c-kana">{{ t.famKana }} {{ t.givenKana }}</div>
          <div class="c-name">{{ t.family }} {{ t.given }}</div>
        </div>
      </RouterLink>
    </div>
  </div>
</template>

<style>
body { margin: 0; }
</style>

<style scoped>
.page {
  --card-line: #d3d3d3;
  --photo: #b7b7b7;
  --photo-fg: #8c8c8c;
  --ink: #3d3d3d;
  --ink-soft: #555555;
  min-height: 100vh;
  background: #f0f0f0;
  color: var(--ink);
  font-family: "Noto Sans JP", "Hiragino Sans", "Yu Gothic", "Meiryo", system-ui, sans-serif;
  box-sizing: border-box;
  padding: 28px max(16px, env(safe-area-inset-right, 0px)) 28px max(16px, env(safe-area-inset-left, 0px));
}
.grid {
  container-type: inline-size;
  max-width: 600px;
  margin-inline: auto;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5cqw 6cqw;
}
.card {
  container-type: inline-size;
  display: block;
  aspect-ratio: 7 / 10;
  background: #fff;
  border: 1px solid var(--card-line);
  border-radius: 3cqw;
  color: inherit;
  text-decoration: none;
  -webkit-tap-highlight-color: transparent;
}
.card:focus-visible { outline: 3px solid #2f6fdb; outline-offset: 2px; }
.c-in { padding: 8.5cqw; }
.c-photo {
  aspect-ratio: 146 / 109;
  background: var(--photo);
  color: var(--photo-fg);
  display: grid;
  place-items: center;
  overflow: hidden;
  font-size: 20cqw;
  font-weight: 900;
}
.c-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.c-kana {
  margin-top: 9cqw;
  font-size: 5.7cqw;
  font-weight: 700;
  color: var(--ink-soft);
  line-height: 1.3;
  letter-spacing: 0.05em;
}
.c-name {
  font-size: 15.5cqw;
  font-weight: 900;
  line-height: 1.2;
}

@media (max-width: 600px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>