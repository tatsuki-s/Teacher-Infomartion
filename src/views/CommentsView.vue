
<script setup>
const comments = [
  {
    name: "haru",
    date: "2025.05.24",
    text: "何もしない時間にも、ちゃんと意味があるんですね。\n休日まで予定で埋めていた自分に、少し立ち止まるきっかけをくれました。\n今週末はコーヒーを淹れて、ただ窓の外を眺めてみようと思います。",
    avatar: "https://placehold.co/80x80/d8d5cc/555555?text=haru"
  },
  {
    name: "山本 しおり",
    date: "2025.05.23",
    text: "「余白をつくる」という考え方が好きです。\n何かを足すのではなく、引いてみる。暮らしだけでなく、仕事にも通じる気がしました。何度も読み返したくなる記事でした。",
    avatar: "https://placehold.co/80x80/e2dcd0/555555?text=shiori"
  },
  {
    name: "mori",
    date: "2025.05.22",
    text: "朝の10分を、自分のために。\n記事を読んでから、起きてすぐスマホを見るのをやめてみました。\nそれだけなのに、一日のはじまりが少し穏やかになりました。",
    avatar: "https://placehold.co/80x80/cdd6cd/555555?text=mori"
  },
  {
    name: "たなか",
    date: "2025.05.21",
    text: "頑張らない日があってもいい。\nそんなふうに言ってもらえた気がして、肩の力が抜けました。\nやさしい言葉をありがとうございます。",
    avatar: "https://placehold.co/80x80/e5d8c5/555555?text=tanaka"
  },
  {
    name: "natsumi",
    date: "2025.05.20",
    text: "散歩の途中に、いつもと違う道へ。\n目的を決めずに歩いたら、近所に小さな花屋さんを見つけました。\n余白があると、見える景色も変わるんですね。",
    avatar: "https://placehold.co/80x80/d5dcd0/555555?text=natsumi"
  },
  {
    name: "小林 ゆう",
    date: "2025.05.19",
    text: "忙しい友人にも、そっと届けたい記事。\n「休むこと」と「立ち止まること」は違うのかもしれない。\n読み終わったあとも、そんなことをゆっくり考えています。",
    avatar: "https://placehold.co/80x80/cfd5c9/555555?text=yu"
  }
]
</script>

<template>
  <div class="main-container">

    <div class="content-grid">

      <section class="comments-section">

        <div class="comments-header">
          <h2 class="comments-title">この記事に寄せられた声</h2>
          <span class="comments-total">6 COMMENTS</span>
        </div>

        <div class="comments-list">

          <!-- v-forでコメントを繰り返し表示 -->
          <article
            class="comment-card"
            v-for="comment in comments"
            :key="comment.name"
          >
            <img
              :src="comment.avatar"
              :alt="comment.name"
              class="user-avatar"
            >

            <div class="comment-body">

              <div class="comment-meta">
                <span class="user-name">{{ comment.name }}</span>
                <time class="comment-date">{{ comment.date }}</time>
              </div>

              <p class="comment-text">{{ comment.text }}</p>

            </div>
          </article>

        </div>


      </section>
    </div>
  </div>
</template>

<style scoped>

/* 基本設定 */
:root {
  --bg-color: #f8f7f3;
  --card-bg: #ffffff;
  --text-main: #2d312d;
  --text-sub: #6e736e;
  --text-muted: #989c98;
  --accent-green: #58725a;
  --border-color: #e6e4dd;

  --font-serif: 'Shippori Mincho', 'Yu Mincho', 'Hiragino Mincho ProN', serif;
  --font-sans: 'Noto Sans JP', -apple-system, BlinkMacSystemFont, sans-serif;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* ページ全体 */
body {
  background-color: var(--bg-color);
  color: var(--text-main);
  font-family: var(--font-sans);
  line-height: 1.8;
  -webkit-font-smoothing: antialiased;
}

/* メインコンテナ */
.main-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 72px 32px 100px;
}

/* コメント一覧を中央に配置 */
.content-grid {
  display: flex;
  justify-content: center;
  width: 100%;
}

/* コメント一覧の横幅 */
.comments-section {
  width: 100%;
  max-width: 750px;
}

/* コメント一覧の見出し */
.comments-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 20px;
}

.comments-title {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-main);
  letter-spacing: 0.06em;
}

.comments-total {
  font-size: 11px;
  color: var(--text-muted);
  letter-spacing: 0.1em;
}

/* コメントリスト */
.comments-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* コメントカード */
.comment-card {
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 28px 32px;
  display: flex;
  gap: 20px;
  align-items: flex-start;
}

/* ユーザーアイコン */
.user-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

/* コメント本文 */
.comment-body {
  flex: 1;
  min-width: 0;
}

/* ユーザー名と日付 */
.comment-meta {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 12px;
}

.user-name {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-main);
}

.comment-date {
  font-size: 11px;
  color: var(--text-muted);
  letter-spacing: 0.04em;
}

/* コメント文章 */
.comment-text {
  white-space: pre-line;
  font-size: 14px;
  color: var(--text-main);
  line-height: 1.95;
}

/* リスト末尾 */
.comments-footer {
  margin-top: 40px;
  padding-top: 28px;
  border-top: 1px solid var(--border-color);
  text-align: center;
}

.comments-footer p {
  font-size: 12px;
  color: var(--text-muted);
  letter-spacing: 0.06em;
}

/* スマホ対応 */
@media (max-width: 560px) {

  .main-container {
    padding: 48px 16px 72px;
  }

  .comment-card {
    padding: 22px 16px;
    gap: 14px;
  }

  .user-avatar {
    width: 38px;
    height: 38px;
  }

  .comment-meta {
    flex-direction: column;
    gap: 2px;
  }

}

</style>
