/* -- Слайдер -- */

const sliderArray = [
    '1.jpg',
    '2.jpg',
    '3.jpg',
    '4.jpg',
    '5.jpg',
    '6.png',
]

const sliderImages = [];

const canvasSlider = document.getElementById('canvas2');
const ctx2 = canvasSlider.getContext("2d");

let sliderPosition = 0;

sliderArray.forEach((src, index) => {
    const image = new Image();
    image.src = src;

    image.onload = function () {
        if (index === sliderPosition) {
            drawSlide
        }
    };

    image.onerror = function() {
        console.error('Не вдалося завантажити: ${src}');
    }

    sliderImages.push(image);
});

function drawSlide() {
    const image = sliderImages[sliderPosition];

    ctx2.clearRect(
        0, 0,
        canvasSlider.width, canvasSlider.height
    )

    if(!image
        || !image.complete
        || image.naturalWidth === 0) return;

    const scale = Math.min(
        canvasSlider.width / image.width,
        canvasSlider.height / image.height
    );

    const width = image.width * scale;
    const height = image.height * scale;

    const x = (canvasSlider.width - width) / 2;
    const y = (canvasSlider.height - height) / 2;

    ctx2.drawImage(image, x, y, width, height);
}


drawSlide();

const buttonleft = document.getElementById('buttonleft');
const buttonright = document.getElementById('buttonright');

function changeSlide(direction) {
    sliderPosition += direction;

    if (sliderPosition < 0) {
        sliderPosition = sliderImages.length - 1;
    }
    
    if (sliderPosition >= sliderImages.length) {
        sliderPosition = sliderImages.length - 1;
    }

    drawSlide();
}

buttonleft.addEventListener('click', function(){

});

buttonright.addEventListener('click', function(){

});
    
