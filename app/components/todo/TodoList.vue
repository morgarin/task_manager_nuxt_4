<template>
  <div class="p-4 sm:p-8 max-w-3xl mx-auto">
    <!-- Состояние загрузки -->
    <div v-if="todoStore.loading" class="text-center py-8 text-gray-500">
      Загрузка задач...
    </div>
    
    <!-- Состояние ошибки -->
    <div v-else-if="todoStore.error" class="text-center py-8 text-red-600">
      {{ todoStore.error }}
    </div>
    
    <!-- Пустое состояние -->
    <div v-else-if="todoStore.filteredTodos.length === 0" class="text-center py-8 text-gray-500">
      <p class="text-lg">Нет задач</p>
      <p v-if="todoStore.filter !== 'all' || todoStore.searchQuery" class="text-sm text-gray-400 mt-1">
        Попробуйте изменить фильтр или поиск
      </p>
    </div>
    
    <!-- Список задач -->
    <TodoItem
      v-for="todo in todoStore.filteredTodos"
      :key="todo.id"
      :todo="todo"
    />
  </div>
</template>

<script setup lang="ts">
import { useTodoStore } from '~/stores/todo';

const todoStore = useTodoStore();
</script>