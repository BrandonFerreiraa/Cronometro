const startBtn = document.getElementById('start-btn');
let stopBtn = document.getElementById('stop-btn');
let resetBtn = document.getElementById('reset-btn');
let display = document.getElementById('display');
let number = 0;
let startTime = null;

function start() {
    if (startTime !== null)  return;
    startTime = setInterval (function() {
    number++;
    document.getElementById("display").textContent = formatarTempo(number);

    }, 1000);
}

function stop() {
    clearInterval(startTime);
    startTime = null;
}

function reset() {
    number = 0;
    document.getElementById("display").textContent = "00:00:00";
}

function formatarTempo(segundos) {
  const horas = Math.floor(segundos / 3600);
  const minutos = Math.floor((segundos % 3600) / 60);
  const seg = segundos % 60;

  return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}:${String(seg).padStart(2, "0")}`;
}


startBtn.addEventListener('click', start);
stopBtn.addEventListener('click', stop);
resetBtn.addEventListener('click', reset);
