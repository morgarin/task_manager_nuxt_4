<template>
  <div 
    class="bg-white p-4 rounded-lg shadow-md mb-3 transition-all hover:shadow-lg"
    :class="{ 'opacity-60': todo.completed }"
  >
    <!-- Основная информация -->
    <div class="flex items-center gap-4 flex-wrap">
      <input
        type="checkbox"
        :checked="todo.completed"
        @change="toggleStatus"
        class="w-5 h-5 cursor-pointer"
      />
      
      <span 
        class="flex-1 min-w-[150px] text-base"
        :class="{ 'line-through opacity-60': todo.completed }"
      >
        {{ todo.title }}
      </span>
      
      <span 
        class="text-sm px-2 py-1 rounded"
        :class="todo.completed ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'"
      >
        {{ todo.completed ? 'Выполнено' : 'Не выполнено' }}
      </span>
    </div>
    
    <!-- Действия -->
    <div class="flex items-center gap-2 mt-2 flex-wrap">
      <span class="text-sm text-gray-500">
        {{ formatDate(todo.createdAt) }}
      </span>
      
      <button 
        @click="startEdit" 
        class="p-1 rounded hover:bg-gray-200 transition-colors text-sm"
      >
        Редактировать
      </button>
      
      <button 
        @click="confirmDelete" 
        class="p-1 rounded hover:bg-red-100 transition-colors text-sm"
      >
        Удалить
      </button>
    </div>
    
    <!-- Форма редактирования -->
    <div v-if="editing" class="mt-2 pt-2 border-t border-gray-200">
      <input
        v-model="editTitle"
        type="text"
        @keyup.enter="saveEdit"
        @keyup.escape="cancelEdit"
        class="w-full px-3 py-2 border-2 border-blue-600 rounded text-base focus:outline-none"
      />
      <div class="flex gap-2 mt-2">
        <button 
          @click="cancelEdit" 
          class="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition-colors text-sm"
        >
          Отмена
        </button>
        <button 
          @click="saveEdit" 
          class="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm"
        >
          Сохранить
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { Todo } from '~/types/todo';
import { useTodoStore } from '~/stores/todo';

const props = defineProps<{
  todo: Todo;
}>();

const todoStore = useTodoStore();
const editing = ref(false);
const editTitle = ref(props.todo.title);

const toggleStatus = async () => {
  await todoStore.updateTodo(props.todo.id, { 
    completed: !props.todo.completed 
  });
};

const startEdit = () => {
  editing.value = true;
  editTitle.value = props.todo.title;
};

const saveEdit = async () => {
  if (editTitle.value.trim() && editTitle.value !== props.todo.title) {
    await todoStore.updateTodo(props.todo.id, { 
      title: editTitle.value.trim() 
    });
  }
  editing.value = false;
};

const cancelEdit = () => {
  editing.value = false;
  editTitle.value = props.todo.title;
};

const confirmDelete = () => {
  if (confirm('Вы уверены, что хотите удалить эту задачу?')) {
    todoStore.deleteTodo(props.todo.id);
  }
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};
</script>