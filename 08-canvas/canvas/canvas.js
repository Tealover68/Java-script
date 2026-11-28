const canvas1 = document.getElementById('canvas1');

const context1 = canvas1.getContext('2d');

context1.fillStyle = 'orange';
context1.fillRect(20, 20, 100, 100);
context1.clearRect(40, 40, 50, 50);

context1.strokeStyle = 'green';
context1.lineWidth = 5;
context1.strokeRect(140, 120, 50, 50);