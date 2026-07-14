<template>
  <div class="min-h-screen bg-gray-100">
    <div class="max-w-6xl mx-auto bg-white min-h-screen shadow-lg">
      <TodoHeader />
      <TodoFilters />
      <TodoList />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTodoStore } from '~/stores/todo';

const todoStore = useTodoStore();

onMounted(() => {
  todoStore.fetchTodos();
});
</script>