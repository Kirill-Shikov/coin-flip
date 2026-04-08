#!/usr/bin/env node

const readline = require('readline');
const fs = require('fs');
const path = require('path');
const { hideBin } = require('yargs/helpers');
const yargs = require('yargs');

// путь к файлу логbhjdfybz
const argv = yargs(hideBin(process.argv))
  .option('log', {
    alias: 'l',
    describe: 'путь к файлу для логирования результатов',
    type: 'string',
    demandOption: true
  })
  .help()
  .argv;

const logFilePath = path.resolve(argv.log);
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Константы игры
const orel = 1;
const reshka = 2;
const OPTIONS = {
  [orel]: 'орёл',
  [reshka]: 'решка'
};

console.log('Добро пожаловать в игру "орёл или решка"!');
console.log('Угадайте, что выпадет: 1 — орёл, 2 — решка');
console.log('Для выхода введите "exit"');

function playRound() {
  const secretResult = Math.floor(Math.random() * 2) + 1;

  rl.question('Ваш выбор (1/2): ', (userInput) => {
    // Проверка на выход
    if (userInput.toLowerCase() === 'exit') {
      console.log('Спасибо за игру!');
      rl.close();
      return;
    }

    const userChoice = parseInt(userInput, 10);

    // проверяем ввод
    if (isNaN(userChoice) || (userChoice !== orel && userChoice !== reshka)) {
      console.log('Пожалуйста, введите 1 (орёл) или 2 (решка)');
      playRound();
      return;
    }

    // Определяем результат
    const isWin = userChoice === secretResult;
    const resultMessage = isWin ? 'Вы выиграли' : 'Вы проиграли';

    console.log(`Вы выбрали: ${OPTIONS[userChoice]}`);
    console.log(`Выпало: ${OPTIONS[secretResult]}`);
    console.log(resultMessage);

    // Логируем результат
    logGameResult({
      userChoice: OPTIONS[userChoice],
      secretResult: OPTIONS[secretResult],
      isWin,
      timestamp: new Date().toISOString()
    });

    playRound();
  });
}

// Функция для логирования результата в файл
function logGameResult(result) {
  try {
    const logEntry = JSON.stringify(result, null, 2) + '\n';

    fs.appendFile(logFilePath, logEntry, (err) => {
      if (err) {
        console.error('Ошибка при записи в лог-файл:', err);
      }
    });
  } catch (error) {
    console.error('Критическая ошибка при логировании:', error);
  }
}

playRound();

// Обработка завершения программы
rl.on('close', () => {
  console.log('Игра завершена!');
  process.exit(0);
});
