import { getTodos } from '../../utils/todos';

// Создание хендлера для получения списка задач
export default defineEventHandler(() => {
  return getTodos();
});