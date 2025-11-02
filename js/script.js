let firstBox = document.getElementById("firstBox");
let secondBox = document.getElementById("secondBox");
let thirdBox = document.getElementById("thirdBox");
let fourBox = document.getElementById("fourBox");
let fiveBox = document.getElementById("fiveBox");
let sixBox = document.getElementById("sixBox");
// box gular jonno

let numone = document.getElementById("numone");
let numThree = document.getElementById("numThree");
let numFour = document.getElementById("numFour");
let numFive = document.getElementById("numFive");

//    1at box

let one = document.getElementById("one");

one.addEventListener("click", () => {
  firstBox.setAttribute("hidden", true);
  secondBox.removeAttribute("hidden");
});

//  2nd box

let two = document.getElementById("two");
let playerone = document.getElementById("playerone");
two.addEventListener("click", () => {
  let num = numone.value;
  if (num == "") {
    playerone.removeAttribute("hidden");
    playerone.innerText = " Name is Missing ";
  } else {
    playerone.setAttribute("hidden", true);
    secondBox.setAttribute("hidden", true);
    thirdBox.removeAttribute("hidden");
  }
});

//   3rd number box

let tpone = document.getElementById("tpone");
let playerTwo = document.getElementById("playerTwo");

tpone.addEventListener("click", () => {
  let num = numThree.value;
  if (num == "") {
    playerTwo.removeAttribute("hidden");
    playerTwo.innerText = " Number is Missing ";
  } else {
    let ok = numThree.value;

    if (ok >= 0 && ok <= 9) {
      playerTwo.setAttribute("hidden", true);
      thirdBox.setAttribute("hidden", true);
      fourBox.removeAttribute("hidden");
    } else {
      playerTwo.removeAttribute("hidden");
      playerTwo.innerText = " Give A Number of Value";
    }
  }
});

// 4th number box

let tpTwo = document.getElementById("tpTwo");
let PlayerFour = document.getElementById("PlayerFour");
tpTwo.addEventListener("click", () => {
  let num = numFour.value;
  if (num == "") {
    PlayerFour.removeAttribute("hidden");
    PlayerFour.innerText = " Name is Missing ";
  } else {
    PlayerFour.setAttribute("hidden", true);
    fourBox.setAttribute("hidden", true);
    fiveBox.removeAttribute("hidden");
  }
});

//    5th number box

let Six = document.getElementById("Six");
let tpThree = document.getElementById("tpThree");
let PlayerFive = document.getElementById("PlayerFive");

tpThree.addEventListener("click", () => {
  let num = numFive.value;
  if (num == "") {
    PlayerFive.removeAttribute("hidden");
    PlayerFive.value = " Number is Missing ";
  } else {
    let ok = numFive.value;

    if (ok >= 0 && ok <= 9) {
      if (numFive.value == numThree.value) {
        fiveBox.setAttribute("hidden", true);
        sixBox.removeAttribute("hidden");
        Six.innerHTML = "Congratulation! <br> <span style = 'color:green'>" +
      numFour.value +
      "</span> Wins!";;
         Six.value.style.color = "green"
      } else {
        fiveBox.setAttribute("hidden", true);
        sixBox.removeAttribute("hidden");
        Six.innerText = " Congrats " + numone.value + " Win";
      }
    } else {
      PlayerFive.removeAttribute("hidden");
      PlayerFive.value = " Give A Number of Value";
    }
  }
});

//    6th number box

let numSix = document.getElementById("numSix");

numSix.addEventListener("click", () => {
  sixBox.setAttribute("hidden", true);
  firstBox.removeAttribute("hidden");

  numone.value = "";
  numThree.value = "";
  numFour.value = "";
  numFive.value = "";
});
