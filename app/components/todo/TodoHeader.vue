<template>
  <header class="flex justify-between items-center p-4 sm:p-8 bg-gray-50 border-b-2 border-gray-200 flex-wrap gap-4">
    <h1 class="text-2xl font-bold">Список задач</h1>
    
    <div class="flex items-center gap-4 flex-wrap">
      <span class="font-medium text-gray-600">
        Активных задач: {{ todoStore.activeCount }}
      </span>
      
      <button 
        @click="showForm = true" 
        class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-base"
      >
        + Добавить задачу
      </button>
    </div>
    
    <!-- Окно для добавления задачи -->
    <TodoForm 
      v-if="showForm" 
      @close="showForm = false"
      @created="handleCreated"
    />
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useTodoStore } from '~/stores/todo';

const todoStore = useTodoStore();
const showForm = ref(false);

const handleCreated = () => {
  showForm.value = false;
};
</script>