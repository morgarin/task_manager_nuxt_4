// Структура задачи
export interface Todo {
  id:         number;
  title:      string;
  completed:  boolean;
  createdAt:  string;
}

// Тип для фильтрации
export type FilterType = 'all' | 'active' | 'completed';

// Тип для сортировки
export type SortType = 'date' | 'title';