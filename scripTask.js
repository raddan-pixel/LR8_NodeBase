const bcrypt = require('bcrypt');

const PASSWORDS = Array.from({ length: 13 }, (_, i) => `password_${i + 1}`);
const SALT_ROUNDS = 10;

async function main() {
  console.log(`Шифруем ${PASSWORDS.length} паролей одновременно (saltRounds=${SALT_ROUNDS})...\n`);

  const results = [];
  const startAll = Date.now();

  // Запускаем все hash-операции одновременно
  const promises = PASSWORDS.map(async (pwd, index) => {
    const t0 = process.hrtime.bigint();
    const hash = await bcrypt.hash(pwd, SALT_ROUNDS);
    const t1 = process.hrtime.bigint();
    const elapsedMs = Number(t1 - t0) / 1_000_000;

    results[index] = { index: index + 1, pwd, hash, ms: elapsedMs };
  });

  await Promise.all(promises);

  results.forEach(r => {
    console.log(`#${r.index}  "${r.pwd}" → ${r.hash}  (${r.ms.toFixed(2)} ms)`);
  });

  const totalMs = Date.now() - startAll;

  console.log('\n=== Время ===');
  console.log(`Суммарное время всех 13 операций:  ${results.reduce((s, r) => s + r.ms, 0).toFixed(2)} ms`);
  console.log(`Реальное время выполнения (wall):   ${totalMs} ms`);
  console.log(`Среднее время одного hash:         ${(results.reduce((s, r) => s + r.ms, 0) / results.length).toFixed(2)} ms`);

  console.log('\n=== Почему выдались такие значения ===');
  console.log(`
1. bcrypt — это намеренно медленный алгоритм (adaptive hash), используется
   для паролей: он делает много раундов (2^saltRounds) с Blowfish-шифрованием,
   чтобы усложнить перебор.
2. При saltRounds=10 каждый hash занимает ~50-100 мс на CPU. Это нормально.
3. 13 операций запускаются параллельно (Promise.all), но Node.js однопоточный
   на уровне JS, а bcrypt.hash выполняет тяжёлую работу в пуле libuv (async API).
   Поэтому суммарное время ≈ времени самой медленной операции, а не 13×.
   Реальное wall-время (${totalMs} ms) намного меньше суммы отдельных времён
   (${results.reduce((s, r) => s + r.ms, 0).toFixed(0)} ms), что и подтверждает параллелизм.
4. Разные значения времени для каждого пароля — норма: пул потоков libuv
   (по умолчанию 4 потока) выполняет задачи по очереди, поэтому они конкурируют
   за CPU, а также возможен разброс из-за планировщика ОС.
`);
}

main().catch(err => {
  console.error('Ошибка:', err);
  process.exit(1);
});