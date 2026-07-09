"use strict";

const week = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const currentDayIndex = (new Date().getDay() + 6) % 7;

const htmlString = week
  .map(function (day, i) {
    const isWeekend = i === 5 || i === 6;
    const isWeekday = i === currentDayIndex;

    if (isWeekday && isWeekend) return `<b><i>${day}</i></b>`;
    if (isWeekend) return `<i>${day}</i>`;
    if (isWeekday) return `<b>${day}</b>`;
    return day;
  })
  .join("<br>");

const outputBlock = document.createElement("div");
outputBlock.innerHTML = htmlString;
document.body.appendChild(outputBlock);
