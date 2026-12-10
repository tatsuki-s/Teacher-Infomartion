
<script setup>
// 年表のデータ
const list = [
  {
    time: "2009",
    old: "0才",
    description: "誕生"
  },
{
    time: "2009",
    old: "3か月",
    description: "大地を踏みしめる"
  },
  {
    time: "2026",
    old: "17才",
    description: "目覚める"
  },
      {
    time: "2026",
    old: "17才",
    description: "道交法で追われる身となる"
  },
]
</script>

<template>
  <div class="career-page">
    <h1>経歴紹介ページ</h1>

    <table>
      <!-- 見出し部分（固定） -->
      <tr>
        <th>時期</th>
        <th>年齢</th>
        <th>出来事</th>
      </tr>

      <!-- データ部分（v-forで繰り返す） -->
      <tr v-for="item in list" :key="item.time">
        <td>{{ item.time }}</td>
        <td>{{ item.old }}</td>
        <td>{{ item.description }}</td>
      </tr>
    </table>
  </div>
</template>

<style scoped>
.career-page {
  padding: 20px;
}

h1 {
  text-align: center;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  border: 1px solid black;
  padding: 10px;
  text-align: center;
}

th {
  background-color: #eeeeee;
}
</style>
