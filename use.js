const { loadData } = require('./dataLoader');
const { sortStringsIgnoreSpaces } = require('./stringSorted');
const { createDir, writeFile } = require('./fsModule');

async function main() {
  const URL = 'https://jsonplaceholder.typicode.com/users';

  console.log('Загрузка пользователей...');
  const { data: users, isLoading, error } = await loadData(URL);

  if (error) {
    console.error('Ошибка загрузки:', error.message);
    process.exit(1);
  }

  console.log(`isLoading: ${isLoading}`);
  console.log(`Загружено пользователей: ${users.length}`);

  const names = users.map(u => u.name);
  const sortedNames = sortStringsIgnoreSpaces(names);

  const byName = new Map(users.map(u => [u.name, u.email]));
  const sortedEmails = sortedNames.map(n => byName.get(n));

  createDir('users');
  writeFile('users/names.txt', sortedNames.join('\n'));
  writeFile('users/emails.txt', sortedEmails.join('\n'));

  console.log('\nСоздано:');
  console.log('  users/names.txt');
  console.log('  users/emails.txt');
  console.log('\nОтсортированные имена:');
  sortedNames.forEach((n, i) => console.log(`  ${i + 1}. ${n}`));
}

main().catch(err => {
  console.error('Ошибка:', err);
  process.exit(1);
});