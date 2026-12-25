const os = require('os');

const GB = 1024 ** 3;

function showOSInfo() {
  const nets = os.networkInterfaces();
  const firstInterfaceName = Object.keys(nets)[0];
  const firstInterface = nets[firstInterfaceName]?.[0];

  console.log('=== Информация об ОС ===');
  console.log('Платформа:        ', os.platform());
  console.log('Свободная память: ', (os.freemem() / GB).toFixed(2), 'GB');
  console.log('Главная директория:', os.homedir());
  console.log('Имя ОС:           ', os.type(), os.release());
  console.log('Сетевой интерфейс:', firstInterfaceName,
    firstInterface?.address || 'нет данных');
}


function hasMoreThan4GB() {
  return os.freemem() > 4 * GB;
}


function showOSInfoIfAllowed() {
  const access = (process.env.USER_MODE || 'user').toLowerCase();

  if (access === 'admin') {
    showOSInfo();
    return true;
  }

  console.log('Доступ к информации об ОС запрещён (нужен режим admin). Текущий:', access);
  return false;
}

module.exports = { showOSInfo, hasMoreThan4GB, showOSInfoIfAllowed };

// Если запустить файл напрямую — покажем демо
if (require.main === module) {
  showOSInfoIfAllowed();
  console.log('Свободная память > 4GB?', hasMoreThan4GB());
}