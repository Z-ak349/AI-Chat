<script setup lang="ts">
import MainList from '@/components/mainList/index.vue'
defineOptions({
  name: 'HomePage',
})

</script>

<template>
  <div class="main-container">
    <div class="left">
      <MainList />
    </div>
    <div class="right"></div>
  </div>
 </template>

<style scoped lang="scss">
.title {
  font-size: 24px;
  color: #333;
  .sub-title {
    font-size: 16px;
    color: #666;
  }
}
</style>
