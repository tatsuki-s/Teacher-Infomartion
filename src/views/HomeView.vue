<script setup lang="ts">
// import { teachers } from '../data/teachers'

// 仮:データのファイルができるまでの仮置き(人数を変えるときは 12 を書き換える)
const teachers = Array.from({ length: 12 }, (_, i) => ({
  id: String(i + 1),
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
  --edge: #fcf9e9; /* ヘッダーと同じ背景色 */
  --card-line: #d3d3d3;
  --card-hover: #e9e9e9; /* ホバーしたときのカードの灰色 */
  --photo: #b7b7b7;
  --photo-fg: #8c8c8c;
  --ink: #3d3d3d;
  --ink-soft: #555555;
  min-height: 100vh;
  background: var(--edge);
  color: var(--ink);
  font-family: "Noto Sans JP", "Hiragino Sans", "Yu Gothic", "Meiryo", system-ui, sans-serif;
  box-sizing: border-box;
  /* 左右の余白:画面が広いほど大きくなる(最小16px) */
  padding: 40px max(clamp(16px, 6vw, 96px), env(safe-area-inset-right, 0px)) 40px max(clamp(16px, 6vw, 96px), env(safe-area-inset-left, 0px));
}

/* 画面の幅に合わせて列の数を変える:2列(スマホ〜タブレット) → 3列 → 4列 → 5列 */
.grid {
  max-width: 560px; /* 一覧全体の最大幅 */
  margin-inline: auto;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(20px, 4.8vw, 72px); /* カード同士の間隔(広げるときは数字を大きくする) */
}
@media (min-width: 800px) {
  .grid {
    max-width: 840px;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@media (min-width: 1200px) {
  .grid {
    max-width: 1100px;
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
@media (min-width: 1700px) {
  .grid {
    max-width: 1400px;
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
}

/* カードの中の文字や余白は、カードの幅に合わせて拡大・縮小する */
.card {
  container-type: inline-size;
  display: block;
  aspect-ratio: 7 / 10;
  background: #fff;
  border: 1px solid var(--card-line);
  border-radius: 14px;
  color: inherit;
  text-decoration: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 0.15s ease;
}
/* ホバーしたカードが灰色になる(タッチ操作の端末では働かない) */
@media (hover: hover) {
  .card:hover { background: var(--card-hover); }
}
@media (prefers-reduced-motion: reduce) {
  .card { transition: none; }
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
</style>