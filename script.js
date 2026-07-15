"use strict";

const daysOfWeek = [
  "Воскресенье",
  "Понедельник",
  "Вторник",
  "Среда",
  "Четверг",
  "Пятница",
  "Суббота",
];
const months = [
  "января",
  "февраля",
  "марта",
  "апреля",
  "мая",
  "июня",
  "июля",
  "августа",
  "сентября",
  "октября",
  "ноября",
  "декабря",
];

function updateTheDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const date = today.getDate();
  const dayOfWeek = today.getDay();
  const hours = today.getHours();
  const minutes = today.getMinutes();
  const seconds = today.getSeconds();

  const formatA = `Сегодня ${daysOfWeek[dayOfWeek]}, ${date} ${months[month]} ${year} года, ${hours} ${getPluralForm(hours, ["час", "часа", "часов"])} ${minutes} ${getPluralForm(minutes, ["минута", "минуты", "минут"])} ${seconds} ${getPluralForm(seconds, ["секунда", "секунды", "секунд"])}`;

  const formatB = `${addZeros(date)}.${addZeros(month + 1)}.${year} - ${addZeros(hours)}:${addZeros(minutes)}:${addZeros(seconds)} `;

  document.querySelector(".input-1").textContent = formatA;
  document.querySelector(".input-2").textContent = formatB;
}

function getPluralForm(n, forms) {
  let lastTwoNums = n % 100;
  if (lastTwoNums >= 11 && lastTwoNums <= 14) {
    return forms[2];
  }
  let lastOneNum = n % 10;
  if (lastOneNum === 1) {
    return forms[0];
  } else if (lastOneNum === 2 || lastOneNum === 3 || lastOneNum === 4) {
    return forms[1];
  } else {
    return forms[2];
  }
}

function addZeros(zero) {
  return String(zero).padStart(2, "0");
}

updateTheDate();
setInterval(updateTheDate, 1000);
