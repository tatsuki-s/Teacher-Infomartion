<script setup>
const props = defineProps({
  teacherData: {
    type: Object
  },
})
// 年表のデータ
const list = props.teacherData?.timeline || []
</script>

<template>
  <div class="career-page">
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
