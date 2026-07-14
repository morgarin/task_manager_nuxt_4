<template>
  <div class="flex flex-wrap gap-4 p-4 sm:p-8 bg-gray-50 border-b border-gray-200 items-center">
    <!-- Фильтры -->
    <div class="flex items-center gap-2 flex-wrap">
      <label class="text-sm font-medium text-gray-700">Фильтр:</label>
      <div class="flex gap-1">
        <button
          v-for="filter in filters"
          :key="filter.value"
          :class="[
            'px-3 py-1 border rounded text-sm transition-colors',
            todoStore.filter === filter.value 
              ? 'bg-blue-600 text-white border-blue-600' 
              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
          ]"
          @click="todoStore.setFilter(filter.value)"
        >
          {{ filter.label }}
        </button>
      </div>
    </div>
    
    <!-- Сортировка по дате или названию -->
    <div class="flex items-center gap-2">
      <label class="text-sm font-medium text-gray-700">Сортировка:</label>
      <select 
        :value="todoStore.sortBy" 
        @change="todoStore.setSortBy(($event.target as HTMLSelectElement).value as any)"
        class="px-3 py-1 border border-gray-300 rounded text-sm bg-white focus:outline-none focus:border-blue-600"
      >
        <option value="date">По дате</option>
        <option value="title">По названию</option>
      </select>
    </div>
    
    <!-- Поиск по имени задачи -->
    <div class="flex-1 min-w-[200px]">
      <input
        type="text"
        placeholder="Поиск задач..."
        :value="todoStore.searchQuery"
        @input="todoStore.setSearchQuery(($event.target as HTMLInputElement).value)"
        class="w-full px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-600 transition-colors"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTodoStore } from '~/stores/todo';
import type { FilterType } from '~/types/todo';

const todoStore = useTodoStore();

// Фильтр по статусу задачи
const filters: { label: string; value: FilterType }[] = [
  { label: 'Все', value: 'all' },
  { label: 'Активные', value: 'active' },
  { label: 'Выполненные', value: 'completed' }
];
</script>