require('dotenv').config({
  path: `.env.${process.env.NODE_ENV || 'development'}`
});

const info = {
  'Имя': process.env.FIRST_NAME,
  'Фамилия': process.env.LAST_NAME,
  'Группа': process.env.GROUP,
  'Номер по списку': process.env.LIST_NUMBER,
  'Режим (MODE)': process.env.MODE,
};

console.log('=== Данные из .env (через process.env) ===');
for (const [key, value] of Object.entries(info)) {
  console.log(`${key}: ${value}`);
}