// Пакет todos предоставляет инструменты для работы с задачами

// Импорт функции Todo из пакета app/types/todo
import type { Todo } from '../../app/types/todo';

// Глобальные переменные
let todos: Todo[] = []; // Массив задач
let nextId = 1;         // id первого элемента

// getTodos возвращает массив всех задач
export function getTodos(): Todo[] {
  return todos;
}

// addTodo создает новую задачу
export function addTodo(title: string): Todo {
  const newTodo: Todo = {
    id:         nextId++,
    title:      title.trim(),
    completed:  false,
    createdAt:  new Date().toISOString()
  };
  todos.push(newTodo);
  return newTodo;
}

// updateTodo обновляет данные в задаче
export function updateTodo(id: number, data: { title?: string; completed?: boolean }): Todo | null {
  // Поиск задачи по id
  const index = todos.findIndex(t => t.id === id);
  
  // Если задача не найдена, возвращаем null
  if (index === -1) {
    return null;
  }
  
  // Достаем тело задачи из массива по найденному id
  const todo = todos[index];
  
  // Проверка на существование задачи
  if (!todo) {
    return null;
  }
  
  // Обновляем только переданные поля
  if (data.title !== undefined) {
    todo.title = data.title;
  }
  if (data.completed !== undefined) {
    todo.completed = data.completed;
  }
  
  return todo;
}

// deleteTodo удаляет задачу по id
export function deleteTodo(id: number): boolean {
  // Получение длины массива
  const initialLength = todos.length;
  // Убираем задачу из массива по ее id
  todos = todos.filter(t => t.id !== id);
  // Проверка по длине маасива, удалена ли задача
  return todos.length < initialLength;
}