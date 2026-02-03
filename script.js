var inputNumber = document.querySelector(".input-number");
var inputAge = document.getElementById("inputAge");
var inputName = document.getElementById("inputName");
var addButton = document.getElementById("add");
var addAgeButton = document.getElementById("addAge");
var addNameButton = document.getElementById("addName");
var infoName = document.getElementById("infoName");
var infoAge = document.getElementById("infoAge");
var addInfo = document.getElementById("addInfo");
var tBody = document.getElementById("tBody");
var article = document.querySelector(".user-data");
var pNumber = document.getElementById("number");
var pCount = document.getElementById("count");
var error = document.getElementById("error");
var ageError = document.getElementById("ageError");
var nameError = document.getElementById("nameError");
var infoError = document.getElementById("infoError");

var regexNumber = /^[0-9]+$/;
var regexAge = /^(1[1-9]|[2-5][0-9])$/;
var regexName = /^[A-Za-z\u0600-\u06FF]{3,10}$/;

var number = 0;
var count = 0;

addButton.addEventListener("click", function () {
  number = inputNumber.value;
  if (regexNumber.test(number)) {
    inputNumber.value = "";
    pNumber.textContent = number;
    error.style.visibility = "hidden";
  } else {
    error.style.visibility = "visible";
  }
  if (number > 0 || count < number) {
    article.style.display = "flex";
  }
});

addAgeButton.addEventListener("click", function () {
  age = inputAge.value;
  if (regexAge.test(age)) {
    infoAge.textContent = age;
    inputAge.value = "";
    ageError.style.visibility = "hidden";
  } else {
    ageError.style.visibility = "visible";
  }
});

addNameButton.addEventListener("click", function () {
  userName = inputName.value;
  if (regexName.test(userName)) {
    console.log("Name added:", userName);
    infoName.textContent = userName;
    inputName.value = "";
    nameError.style.visibility = "hidden";
  } else {
    nameError.style.visibility = "visible";
  }
});

addInfo.addEventListener("click", function () {
  if (infoName.textContent !== "" && infoAge.textContent !== "") {
    var tr = document.createElement("tr");
    var tdName = document.createElement("td");
    var tdAge = document.createElement("td");
    tdName.textContent = infoName.textContent;
    tdAge.textContent = infoAge.textContent;
    tr.appendChild(tdName);
    tr.appendChild(tdAge);
    tBody.appendChild(tr);
    infoName.textContent = "";
    infoAge.textContent = "";
    count++;
    pCount.textContent = count;
    infoError.style.visibility = "hidden";
    if (count >= number) {
      article.style.display = "none";
      count = 0;
      pCount.textContent = count;
    }
  } else {
    infoError.style.visibility = "visible";
  }
});
