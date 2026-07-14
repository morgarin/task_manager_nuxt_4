import { addTodo } from '../../utils/todos';

// Создание хендлера для добавления задачи
export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  
  // Валидация: название обязательно
  if (!body.title || body.title.trim() === '') {
    throw createError({
      statusCode: 400,
      statusMessage: 'Необходимо название задачи'
    });
  }
  
  return addTodo(body.title);
});