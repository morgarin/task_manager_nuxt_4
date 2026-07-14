// Пакет todo - управление состоянием на клиентской стороне

import { defineStore } from 'pinia';
import type { Todo, FilterType, SortType } from '../types/todo';

// Экспорт константы useTodoStore с хранилищем todo
export const useTodoStore = defineStore('todo', {
  // Все хранящиеся данные
  state: () => ({
    todos:        [] as Todo[],           // Массив задач
    loading:      false,                  // Флаг загрузки (true когда есть запрос к API)
    error:        null as string | null,  // Сообщение об ошибке
    filter:       'all' as FilterType,    // Текущий фильтр
    sortBy:       'date' as SortType,     // Поле для сортировки
    searchQuery:  ''                      // Строка поиска
  }),
  
  // Геттеры - функции, которые вычисляют значение на основе состояния
  getters: {
    // Фильтрованные и отсортированные задачи
    filteredTodos(): Todo[] {
      // Создание копии массива
      let result = [...this.todos];
      
      // Фильтрация (только задачи с нужным статусом)
      if (this.filter === 'active') {
        result = result.filter(t => !t.completed);
      } else if (this.filter === 'completed') {
        result = result.filter(t => t.completed);
      }
      
      // Поиск по искомой строке
      if (this.searchQuery.trim()) {
        const query = this.searchQuery.toLowerCase().trim();
        result = result.filter(t => 
          t.title.toLowerCase().includes(query)
        );
      }
      
      // Сортировка по дате или названию
      if (this.sortBy === 'date') {
        result.sort((a, b) => 
          // Сортировка от старых к новым
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      } else if (this.sortBy === 'title') {
        // Сортировка по названию
        result.sort((a, b) => a.title.localeCompare(b.title));
      }
      
      return result;
    },
    
    // Количество невыполненных задач
    activeCount(): number {
      return this.todos.filter(t => !t.completed).length;
    }
  },
  
  // Методы для изменения состояния
  actions: {
    // Загружает задачи с сервера
    async fetchTodos() {
      // Начало загрузки
      this.loading = true;
      this.error = null;
      
      try {
        // Ожидание ответа от API
        const data = await $fetch<Todo[]>('/api/todos');
        // Сохранение данных
        this.todos = data;
        // Улавливание ошибок
      } catch (err: any) {
        this.error = 'Ошибка загрузки задач';
        console.error(err);
      } finally {
        this.loading = false;
      }
    },
    
    // Создание задачи
    async createTodo(title: string) {
      try {
        // Ожидание ответа от API
        const newTodo = await $fetch<Todo>('/api/todos', {
          method: 'POST',
          body: { title }
        });
        this.todos.push(newTodo);
        return newTodo;
      } catch (err: any) {
        this.error = 'Ошибка создания задачи';
        console.error(err);
        throw err;
      }
    },
    
    // Обновление задачи
    async updateTodo(id: number, data: Partial<Pick<Todo, 'title' | 'completed'>>) {
      try {
        const updated = await $fetch<Todo>(`/api/todos/${id}`, {
          method: 'PATCH',
          body: data
        });
        const index = this.todos.findIndex(t => t.id === id);
        if (index !== -1) {
          this.todos[index] = updated;
        }
        return updated;
      } catch (err: any) {
        this.error = 'Ошибка обновления задачи';
        console.error(err);
        throw err;
      }
    },
    
    // Удаление задачи
    async deleteTodo(id: number) {
      try {
        await $fetch(`/api/todos/${id}`, {
          method: 'DELETE'
        });
        this.todos = this.todos.filter(t => t.id !== id);
      } catch (err: any) {
        this.error = 'Ошибка удаления задачи';
        console.error(err);
        throw err;
      }
    },
    
    // Установка фильтра
    setFilter(filter: FilterType) {
      this.filter = filter;
    },
    
    // Установка сортировки
    setSortBy(sortBy: SortType) {
      this.sortBy = sortBy;
    },
    
    // Установка поискового запроса
    setSearchQuery(query: string) {
      this.searchQuery = query;
    }
  }
});