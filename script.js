"use strict";

let lang = "ru";

if (lang === "ru") {
  console.log("Понедельник");
  console.log("Вторник");
  console.log("Среда");
  console.log("Четверг");
  console.log("Пятница");
  console.log("Суббота");
  console.log("Воскресенье");
} else if (lang === "en") {
  console.log("Monday");
  console.log("Tuesday");
  console.log("Wednesday");
  console.log("Thursday");
  console.log("Friday");
  console.log("Saturday");
  console.log("Sunday");
} else {
  console.log("Язык не определён");
}

switch (lang) {
  case "en":
    console.log("Monday");
    console.log("Tuesday");
    console.log("Wednesday");
    console.log("Thursday");
    console.log("Friday");
    console.log("Saturday");
    console.log("Sunday");
    break;
  case "ru":
    console.log("Понедельник");
    console.log("Вторник");
    console.log("Среда");
    console.log("Четверг");
    console.log("Пятница");
    console.log("Суббота");
    console.log("Воскресенье");
    break;
  default:
    console.log("Язык не определён");
}

const daysOfWeek = [
  [
    "Понедельник",
    "Вторник",
    "Среда",
    "Четверг",
    "Пятница",
    "Суббота",
    "Воскресенье",
  ],
  [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ],
];

let lang = "ru";
let indexOfLang;

indexOfLang = lang === "ru" ? 0 : 1;
console.log(daysOfWeek[indexOfLang][0]);
console.log(daysOfWeek[indexOfLang][1]);



namePerson === "Артем"
  ? console.log("директор")
  : namePerson === "Александр"
    ? console.log("преподаватель")
    : console.log("студент");
