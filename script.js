"use strict";

const func = function (arg) {
  if (typeof arg !== "string") {
    console.log("Аргумент не является строкой!");
    return "";
  }

  const trimmedArg = arg.trim();
  if (trimmedArg.length > 30) {
    return trimmedArg.slice(0, 30) + "...";
  } else {
    return trimmedArg;
  }
};

console.log(func("   Чивирзднеркильмаскишбрунгальдмерк с колой  "));
console.log(func("                     Ёрш"));
console.log(func(124));

