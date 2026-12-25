require('dotenv').config({
  path: `.env.${process.env.NODE_ENV || 'development'}`
});

console.log('=== Текущий режим работы приложения ===');
console.log('NODE_ENV:', process.env.NODE_ENV || '(не задан)');
console.log('MODE:    ', process.env.MODE || '(не задан)');