"use strict"

const scores = JSON.parse(localStorage.getItem("scores")) || undefined;

if (scores != undefined) {
    document.getElementById("level1").innerHTML = scores["1"];
    document.getElementById("level2").innerHTML = scores["2"];
    document.getElementById("level3").innerHTML = scores["3"];
}