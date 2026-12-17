import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      // 教員一覧ページ
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      // 教員プロフィールページ
      path: '/:id',
      name: 'teacher-main',
      component: () => import('../views/TeacherTop.vue'), // 仮置き
      props: true
    },
    {
      // 経歴紹介ページ
      path: '/:id/career',
      name: 'teacher-career',
      component: () => import('../views/TeacherTop.vue'), // 仮置き
      props: true
    },
    {
      // 出版物・論文紹介ページ
      path: '/:id/publications',
      name: 'teacher-publications',
      component: () => import('../views/TeacherTop.vue'), // 仮置き
      props: true
    },
    {
      // 研究紹介ページ
      path: '/:id/research',
      name: 'teacher-research',
      component: () => import('../views/TeacherTop.vue'), // 仮置き
      props: true
    },
    {
      // 趣味・特技ページ
      path: '/:id/hobby',
      name: 'teacher-hobby',
      component: () => import('../views/TeacherTop.vue'), // 仮置き
      props: true
    },
    {
      // 部活動ページ
      path: '/:id/club',
      name: 'teacher-club',
      component: () => import('../views/TeacherTop.vue'), // 仮置き
      props: true
    },
    {
      // コメントページ
      path: '/:id/comments',
      name: 'teacher-comments',
      component: () => import('../views/TeacherTop.vue'), // 仮置き
      props: true
    },
    // 以下デバッグ用
    {
      // 教員プロフィールページ
      path: '/teacher-top',
      name: 'teacher-top',
      component: () => import('../views/TeacherTop.vue')
    },
    {
      // 経歴紹介ページ
      path: '/career',
      name: 'career',
      component: () => import('../views/CareerView.vue')
    },
    {
      // 出版物・論文紹介ページ
      path: '/publications',
      name: 'publications',
      component: () => import('../views/PublicationsView.vue')
    },
    {
      // 研究紹介ページ
      // 趣味・特技紹介ページ
      // 部活動紹介ページ
      path: '/article',
      name: 'article',
      component: () => import('../views/ArticleView.vue')
    },
    {
      // 他の誰かからのコメントページ
      path: '/comments',
      name: 'comments',
      component: () => import('../views/CommentsView.vue')
    },
  ],
})

export default router
