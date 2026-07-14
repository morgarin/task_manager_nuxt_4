<template>
  <!-- Оверлей всего окна -->
  <div 
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" 
    @click.self="close"
  >
    <!-- Контент всего окна -->
    <div class="bg-white p-8 rounded-xl max-w-lg w-11/12 shadow-2xl">
      <h2 class="text-2xl font-bold mb-4">Создать новую задачу</h2>
      
      <form @submit.prevent="handleSubmit">
        <input
          v-model="title"
          type="text"
          placeholder="Введите название задачи..."
          class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-lg focus:outline-none focus:border-blue-600 transition-colors mb-4"
          autofocus
        />
        
        <div class="flex justify-end gap-3">
          <button 
            type="button" 
            @click="close" 
            class="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-base"
          >
            Отмена
          </button>
          
          <button 
            type="submit" 
            class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-base"
            :disabled="!title.trim()"
          >
            Создать
          </button>
        </div>
      </form>
      
      <p v-if="error" class="text-red-600 mt-3 text-sm">{{ error }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useTodoStore } from '~/stores/todo';

const emit = defineEmits(['close', 'created']);
const todoStore = useTodoStore();

const title = ref('');
const error = ref('');

const close = () => {
  emit('close');
};

const handleSubmit = async () => {
  if (!title.value.trim()) {
    error.value = 'Название задачи обязательно';
    return;
  }
  
  try {
    await todoStore.createTodo(title.value);
    title.value = '';
    error.value = '';
    emit('created');
  } catch (err) {
    error.value = 'Не удалось создать задачу';
  }
};
</script>