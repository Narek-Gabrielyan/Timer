"use strict"

const year = document.querySelector("#year");
const days = document.querySelector("#days");
const hours = document.querySelector("#hours");
const minutes = document.querySelector("#minutes");
const seconds = document.querySelector("#seconds");

const title = document.querySelector("#title");
const coutdown = document.querySelector("#coutdown");
const endTerm = document.querySelector("#end-of-term");

const currentYear = new Date().getFullYear();  // Տարեթիվը

const nextYear = new Date(`September 01 ${currentYear} 09:00:00`);  // Ժամկետի ավարտը

year.innerText = currentYear;

function updateCounter() {

  const currentTime = new Date(); // Ներկայիս ժամանակահատվածը

  const diff = nextYear - currentTime; // Մնացորդ ժամանակը, միլիվարկյաններով

  const daysLeft = Math.floor(diff / 1000 / 60 / 60 / 24); // Օր

  const hoursLeft = Math.floor(diff / 1000 / 60 / 60) % 24; // Ժամ

  const minutesLeft = Math.floor(diff / 1000 / 60) % 60; // Րոպե

  const secondsLeft = Math.floor(diff / 1000) % 60; // Վայրկյան
    
  if (secondsLeft >= 0) {
    days.innerText = daysLeft;
    hours.innerText = hoursLeft;
    minutes.innerText = minutesLeft < 10 ? "0" + minutesLeft : minutesLeft;
    seconds.innerText = secondsLeft < 10 ? "0" + secondsLeft : secondsLeft;
  }
  else {
    title.style.display = "none";
    coutdown.style.display = "none";
    endTerm.style.display = "block";
  }
}

updateCounter(); // ֆունկցիայի կանչը

setInterval(updateCounter, 1000); // ֆունկցիայի կանչը, ամեն վարկյան