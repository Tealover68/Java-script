const canvasMatrix = document.getElementById('canvas1');
const ctx1 = canvasMatrix.getContext('2d');

const canvasWidth = canvasMatrix.width;
const canvasHeight = canvasMatrix.height;

const symbols = "YUYZGBYVIUEBYVZIYUFIBFLAFYOEBLVZHAOBLNVUASHA2122367549653691556295";
const matrix = symbols.split(""); 
const fontSize = 20;
const columns = Math.floor(canvasWidth / fontSize);
const textPosition = [];

 for (let i = 0; i < columns; i++) {
    textPosition[i] = 1;
 }

function drawMatrix() {
    console.log('drawMatrix');
    ctx1.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx1.fillRect(0, 0, canvasWidth, canvasHeight);

    ctx1.fillStyle = '#0F0';
    ctx1.font = `${fontSize}px system-ui`;

    for (let i = 0; i < columns; i++) {
        const text = matrix[Math.floor(Math.random() * matrix.length)];
        console.log('text', text);

        ctx1.fillText(text, i * fontSize, textPosition[i] * fontSize);

        if (textPosition[i] * fontSize > canvasHeight && Math.random() > 0.975) {
            textPosition[i] = 0; 
        }

        textPosition[i]++;
    }

    requestAnimationFrame(drawMatrix);
}

drawMatrix();
