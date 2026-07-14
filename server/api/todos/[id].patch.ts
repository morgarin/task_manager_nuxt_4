// [id].patch - реализует изменение задачи по id

// Импорт функции updateTodo из пакета utils/todos
import { updateTodo } from '../../utils/todos';

// Экспорт основной функции
export default defineEventHandler(async (event) => {
  // Получение параметра id из контекста запроса
  const idParam = event.context.params?.id;

  // Если id передан в неверном формате возвращаем ошибку
  if (!idParam) {
    throw createError({
      statusCode: 400,
      statusMessage: 'ID задачи не указан'
    });
  }

  // Чтение тела запроса, то же самое что и decoder.Decode(&body)
  const body = await readBody(event);

  // Парсим параметр для получения id
  const id = parseInt(idParam);

  // Response с ошибкой 400 при неверном id задачи
  if (isNaN(id) || id <= 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Неверный ID'
    });
  }
  
  // Собираем данные для обновления
  const updateData: { title?: string; completed?: boolean } = {};
  
  // Проверка на отсутствие названия
  if (body.title !== undefined) {
    if (typeof body.title !== 'string' || body.title.trim() === '') {
      throw createError({
        statusCode: 400,
        statusMessage: 'Название не может быть пустым'
      });
    }
    updateData.title = body.title.trim();
  }
  
  // Проверка на отстутствие статуса задачи
  if (body.completed !== undefined) {
    if (typeof body.completed !== 'boolean') {
      throw createError({
        statusCode: 400,
        statusMessage: 'Статус должен быть boolean'
      });
    }
    updateData.completed = body.completed;
  }
  
  // Проверяем что есть что обновлять
  if (Object.keys(updateData).length === 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Нет данных для обновления'
    });
  }
  
  // Обновление задачи
  const updated = updateTodo(id, updateData);
  
  // Проверка, прошло ли обовление удачно
  if (!updated) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Задача не найдена'
    });
  }
  
  return updated;
});