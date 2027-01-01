let time = document.querySelector('#time');
let period = document.querySelector('#period');

function updateClock() {
  let date = new Date();

  let hours = date.getHours();
  let mins = date.getMinutes();
  let sec = date.getSeconds();

  let amorpm = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12;

  if (hours == 0) {
    hours = 12;
  }

  hours = String(hours).padStart(2, '0');
  mins = String(mins).padStart(2, '0');
  sec = String(sec).padStart(2, '0');

  time.textContent = `${hours}:${mins}:${sec}`;
  period.textContent = amorpm;
}

updateClock();
setInterval(updateClock, 1000);