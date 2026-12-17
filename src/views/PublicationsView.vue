<template>
  <div class="page">

    <div class="publication">

      <div class="header">
        <h2>出版物のタイトル</h2>
        <div class="publication-image">
          <img/>
        </div>
      </div>

      <div class="description">
        <p>ここに出版物の詳しい内容を書く。</p>
      </div>

    </div>

  </div>
</template>

<style scoped>
.page {
  box-sizing: border-box;
  width: 794px;
  max-width: 100%;
  margin: 30px auto;
  padding: 40px;
  background: #fbfaf6;
  color: #29433d;
  font-family: sans-serif;
}

.publication {
  margin-bottom: 25px;
  padding: 25px;
  background: #e9efe5;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 15px;
}

h2 {
  font-size: 26px;
  font-weight: bold;
  margin: 0;
}

.publication-image {
  width: 150px;
  height: 180px;
  background: #fbfaf6;
  border: 1px solid #6c897d;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 14px;
}

.description {
  background: #fbfaf6;
  padding: 15px;
  min-height: 100px;
}

p {
  font-size: 16px;
  line-height: 1.8;
}
</style>