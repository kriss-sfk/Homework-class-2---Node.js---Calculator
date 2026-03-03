
/* Креирање на модул за конверзија на вредности од еден во друг систем 
(mi -> km, c -> f, lbs -> kg, ft -> m)
- Фајлот треба да се вика: conversion.js

- Калкулаторот треба да има модуло операција ( % )
- Истиот калкулатор треба да го преправите во if/else if/else блокови*/

/* RESENIE treba da konvertiram osnovni pod/

da smenam miles to km i da ja vratam preku 
return funkcijata inaku kje mi dade unspecified*/

function convertMilesToKm(mi) {
  return mi * 1.6;
}

function convertCtoF(c) {
  return (c * 9) / 5 + 32;
}

function lbsToKg(lbs) {
  return lbs * 0.45;
}

function ftToM(ft) {
  return ft * 0.3;
}

module.exports = {
  convertMilesToKm,
  convertCtoF,
  lbsToKg,
  ftToM
};

