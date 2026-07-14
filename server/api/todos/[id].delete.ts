// [id].delete - реализует удаление задачи по id

// Импорт функции (именованый импорт) deleteTodo из пакета utils/todos
import { deleteTodo } from '../../utils/todos';

// Экспорт основной функции и создание обработчика запросов для API (defineEventHandler(async (event) =>)
// по сути то же самое что и http.HandleFunc("/api/todos/", func(w http.ResponseWriter, r *http.Request)
export default defineEventHandler(async (event) => {
  // Получаем параметр id из запроса
  const idParam = event.context.params?.id;

  // Если id передан в неверном формате возвращаем ошибку
  if (!idParam) {
    throw createError({
      statusCode: 400,
      statusMessage: 'ID задачи не указан'
    });
  }

  // Парсим параметр для получения id
  const id = parseInt(idParam);

  // Response с ошибкой 400 при неверном id задачи
  if (isNaN(id) || id <= 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Неверный ID'
    });
  }
  
  // Удаление задачи
  const deleted = deleteTodo(id);
  
  // Если задача не удалена, то возвращаем ошибку 404
  if (!deleted) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Задача не найдена'
    });
  }
  
  // Возврат true если задача успешна удалена
  return { success: true };
});