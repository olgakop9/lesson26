// Функция для получения данных из файла .json
const getData = async (url) => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Ошибка при получении данных:', error);
    throw error; // пробрасываем для дальнейшей обработки
  }
};

// Функция для отправки данных на сервер (POST)
const sendData = async ({ url, data = {} }) => {
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json', // правильный заголовок для JSON
      },
      body: JSON.stringify(data), // преобразуем объект в JSON-строку
    });
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`);
    }
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Ошибка при отправке данных:', error);
    throw error;
  }
};

// Основная логика: получить данные из db.json, затем отправить их
(async () => {
  try {
    const receivedData = await getData('db.json');
    console.log('Полученные данные:', receivedData);

    const response = await sendData({
      url: 'https://jsonplaceholder.typicode.com/posts',
      data: receivedData,
    });
    console.log('Ответ сервера:', response);
  } catch (error) {
    console.error('Общая ошибка:', error);
  }
})();