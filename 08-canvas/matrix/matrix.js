const canvasMatrix = document.getElementById("canvas1");
const ctx1 = canvasMatrix.getContext('2d');

const canvasWidth = canvasMatrix.width;
const canvasHeight = canvasMatrix.height;

const symbols = "ЙЦУКЕНГШЩЗХЇЄЖДЛОРПАВІФЯЧСМИТЬБЮ1234567890";
const matrix = symbols.split(""); // ["Й", "Ц" ...]
const fontSize = 11;
const colums = Math.floor(canvasWidth / fontSize);
const textPosition = [];

for(let i = 0; i < colums; i++){
     textPosition[i] = 1;
}

function drawMatrix(){
    ctx1.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx1.fillRect(0, 0, canvasWidth, canvasHeight);

    ctx1.fillStyle = "#0f0";
    ctx1.font = `${fontSize}px system-ui`;

    for(let i = 0; i < colums; i++) {
        const text = matrix[Math.floor(Math.random() * matrix.length)];

        ctx1.fillText(text, i * fontSize, textPosition[i] * fontSize);    

        if(
            textPosition[i]*fontSize > canvasHeight && 
            Math.random() > 0.95
        ){
            textPosition[i] = 0;
        }

        textPosition[i]++;
    }

    requestAnimationFrame(drawMatrix);
}

drawMatrix();

