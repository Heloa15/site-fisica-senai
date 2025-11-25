const distanceSlider = document.getElementById("distanceSlider");
const obstacleSlider = document.getElementById("obstacleSlider");
const distanceValue = document.getElementById("distanceValue");
const obstacleValue = document.getElementById("obstacleValue");
const signalOutput = document.getElementById("signalOutput");

function updateSignal() {
    const distance = parseInt(distanceSlider.value);
    const obstacles = parseInt(obstacleSlider.value);

    distanceValue.textContent = distance;
    obstacleValue.textContent = obstacles;

    let signal = 100;
    signal -= distance * 0.05;
    signal -= obstacles * 5;

    if (signal < 0) signal = 0;

    let emoji = "📶";
    if (signal > 75) emoji = "📶📶📶📶";
    else if (signal > 50) emoji = "📶📶📶";
    else if (signal > 25) emoji = "📶📶";
    else if (signal > 5) emoji = "📶";
    else emoji = "❌ Sem sinal";

    signalOutput.textContent = `${emoji} Intensidade do Sinal: ${signal.toFixed(1)}%`;
}

distanceSlider.addEventListener("input", updateSignal);
obstacleSlider.addEventListener("input", updateSignal);

updateSignal();
