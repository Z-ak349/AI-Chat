<!--
 * @Author: azhao 2719649430@qq.com
 * @Date: 2026-12-02 18:28:38
 * @LastEditors: azhao 2719649430@qq.com
 * @LastEditTime: 2026-12-03 00:45:50
 * @FilePath: \AI-Chat\src\components\mianList\listHeader.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="list-header">
    <div>logo</div>
    <button class="add-btn" @click="handleAddClick">新建对话</button>
    <div class="search-bar">
        <input type="text" @keydown.enter="handleSearch" placeholder="搜索对话...">
    </div>
  </div>
</template>

<script lang="ts" setup>
import {} from "vue"
function handleAddClick() {
  console.log("新建对话按钮被点击");
}
function handleSearch(event: KeyboardEvent) {
  const input = event.target as HTMLInputElement;
  const query = input.value.trim();
  if (query) {
    console.log("搜索内容:", query);
    // 在这里可以添加搜索逻辑
  }
}
</script>

<style lang="scss" scoped>
.list-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 10px;
  background-color: #f5f5f5;

  .add-btn {
    padding: 5px 10px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;

    &:hover {
      background-color: #0056b3;
    }
  }

  .search-bar {
    input {
      padding: 5px;
      border: 1px solid #ccc;
      border-radius: 4px;
    }
  }
}
</style>
