<script setup lang="ts">
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()

const navItems = [
  { number: '01', label: '一覧', to: '/' },
  { number: '02', label: 'コメント', to: '/comments' },
]

const isActive = (path: string) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

const pageTitle = computed(() => {
  const titles: Record<string, string> = {
    '/': '教員一覧',
    '/teacher-top': '教員トップ',
    '/career': '経歴紹介',
    '/publications': '出版物・論文',
    '/article': '記事',
    '/comments': 'コメント',
  }
  return titles[route.path] ?? '教員情報'
})
</script>

<template>
  <div class="site-shell">
    <header class="site-header">
      <div class="header-inner">
        <RouterLink class="brand" to="/" aria-label="教員研究所トップ">
          <span class="brand-title">教員研究所</span>
          <span class="brand-subtitle">TEACHERS LAB</span>
        </RouterLink>

        <nav class="site-nav" aria-label="メインナビゲーション">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="nav-link"
            :class="{ 'is-active': isActive(item.to) }"
          >
            <span class="nav-number">{{ item.number }}</span>
            <span>{{ item.label }}</span>
          </RouterLink>
        </nav>
      </div>
    </header>

    <main class="site-main" :aria-label="pageTitle">
      <RouterView />
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <p class="created-by">Created by 教員研究所</p>
        <div class="footer-links">
          <a href="/test" class="footer-link">testlink <span aria-hidden="true">↗</span></a>
          <a href="https://www.ichinoseki.ac.jp/" target="_blank" rel="noopener noreferrer" class="footer-link" aria-label="一関高専公式サイト">
            一関高専 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>

<style>
:root {
  font-family: "Hiragino Kaku Gothic ProN", "Yu Gothic", "Yu Gothic UI", "Noto Sans JP", sans-serif;
  color: #1d1d1d;
  background: #fff;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

* {
  box-sizing: border-box;
}

html,
body,
#app {
  min-width: 320px;
  min-height: 100%;
  margin: 0;
}

body {
  min-height: 100vh;
}

a {
  color: inherit;
  text-decoration: none;
}
</style>

<style scoped>
.site-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #fff;
}

.site-header {
  flex: 0 0 auto;
  height: 96px;
  border-bottom: 1px solid #dfdfdc;
  margin: 0 32px;
}

.header-inner,
.footer-inner {
  width: 100%;
  max-width: 1000px;
  height: 100%;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1;
}

.brand-title {
  font-family: "Yuji Syuku", "Yu Gothic", "Hiragino Kaku Gothic ProN", sans-serif;
  font-size: 30px;
  font-weight: 900;
  letter-spacing: -0.14em;
  transform: scaleX(0.94);
  transform-origin: left center;
}

.brand-subtitle {
  margin-top: 4px;
  margin-left: 1px;
  color: #565656;
  font-size: 7px;
  letter-spacing: 0.32em;
}

.site-nav {
  display: flex;
  align-items: center;
  gap: 58px;
  height: 100%;
}

.nav-link {
  position: relative;
  height: 100%;
  min-width: 68px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  color: #555;
  font-size: 10px;
  letter-spacing: 0.04em;
}

.nav-link::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: 17px;
  width: 0;
  height: 1px;
  background: #b4a9db;
  transform: translateX(-50%);
  transition: width 180ms ease;
}

.nav-link.is-active {
  color: #8e7b7b;
}

.nav-link.is-active::after {
  width: 100%;
}

.nav-number {
  color: #555;
  font-size: 9px;
}

.nav-link.is-active .nav-number {
  color: #b06376;
}

.site-main {
  flex: 1 0 auto;
  min-height: 620px;
  display: flex;
  flex-direction: column;
}

.site-footer {
  flex: 0 0 auto;
  height: 78px;
  border-top: 1px solid #dfdfdc;
  margin: 0 32px;
}

.created-by {
  margin: 0;
  color: #8a8a8a;
  font-size: 8px;
  letter-spacing: 0.02em;
}

.footer-links {
  display: flex;
  align-items: center;
  gap: 58px;
}

.footer-link {
  color: #666;
  font-size: 8px;
}

.footer-link span {
  display: inline-block;
  margin-left: 5px;
  font-size: 10px;
}

@media (max-width: 720px) {
  .site-header,
  .site-footer {
    margin-inline: 20px;
  }

  .site-header {
    height: 84px;
  }

  .header-inner {
    align-items: flex-end;
  }

  .brand {
    margin-bottom: 16px;
  }

  .brand-title {
    font-size: 24px;
  }

  .site-nav {
    gap: 10px;
  }

  .nav-link {
    min-width: 58px;
    height: 84px;
    align-items: flex-end;
    padding-bottom: 18px;
  }

  .nav-link::after {
    bottom: 9px;
  }

  .footer-links {
    gap: 24px;
  }
}

@media (max-width: 460px) {
  .site-header {
    height: 112px;
  }

  .header-inner {
    flex-direction: column;
    align-items: flex-start;
  }

  .brand {
    margin: 16px 0 0;
  }

  .site-nav {
    width: 100%;
    height: 54px;
    justify-content: space-between;
  }

  .nav-link {
    height: 54px;
    align-items: center;
    padding: 0;
  }

  .nav-link::after {
    bottom: 6px;
  }

  .site-footer {
    height: 64px;
  }

  .footer-inner {
    align-items: center;
  }

  .footer-links {
    gap: 14px;
  }
}
</style>
