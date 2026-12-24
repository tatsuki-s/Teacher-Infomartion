<script setup lang="ts">
import MarkdownIt from "markdown-it";

const md = new MarkdownIt();
const html = md.render("# 見出し\n\n**太字**と[リンク](https://example.com)");
</script>
<template>
 <div v-html="html"></div>
 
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

h1 {
  font-size: 26px;
  border-bottom: 1px solid #6c897d;
  padding-bottom: 15px;
}

h2 {
  font-size: 18px;
}

p {
  font-size: 13px;
  line-height: 1.8;
}

.small {
  font-size: 11px;
}

.profile {
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  margin-top: 25px;
}

.info {
  flex: 1;
  min-width: 180px;
}

.photo {
  width: 160px;
  height: 200px;
  background: #eef0e8;
  border: 1px dashed #bdc9bd;
  text-align: center;
  line-height: 200px;
  font-size: 13px;
}

.blank {
  min-height: 25px;
  border-bottom: 1px solid #ccd4c9;
}

.section {
  margin-top: 30px;
  border-bottom: 1px solid #ccd4c9;
}

.text {
  min-height: 100px;
}

.message {
  margin-top: 30px;
  padding: 15px 20px;
  background: #e9efe5;
}

.footer {
  margin-top: 30px;
  padding-top: 10px;
  border-top: 1px solid #ccd4c9;
  font-size: 10px;
}
</style>