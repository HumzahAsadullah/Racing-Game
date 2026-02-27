const gameArea = document.getElementById('gameArea');
const scoreDisplay = document.getElementById('score');

let player = {
  speed: 5,
  score: 0,
  x: 175,
  y: 490
};

let keys = {
  ArrowUp: false,
  ArrowDown: false,
  ArrowLeft: false,
  ArrowRight: false
};

document.addEventListener('keydown', (e) => {
  keys[e.key] = true;
});

document.addEventListener('keyup', (e) => {
  keys[e.key] = false;
});

function createCar() {
  let car = document.createElement('div');
  car.classList.add('car');
  gameArea.appendChild(car);
  return car;
}

function createEnemy(yPos) {
  let enemy = document.createElement('div');
  enemy.classList.add('enemy');
  enemy.style.top = yPos + 'px';
  enemy.style.left = Math.floor(Math.random() * 350) + 'px';
  gameArea.appendChild(enemy);
  return enemy;
}

function moveEnemies(enemies) {
  enemies.forEach((enemy) => {
    let y = parseInt(enemy.style.top);
    y += player.speed;
    if (y > 600) {
      y = -100;
      enemy.style.left = Math.floor(Math.random() * 350) + 'px';
      player.score++;
      scoreDisplay.textContent = "Score: " + player.score;
    }
    enemy.style.top = y + 'px';
  });
}

function detectCollision(car, enemies) {
  let carRect = car.getBoundingClientRect();
  for (let enemy of enemies) {
    let enemyRect = enemy.getBoundingClientRect();
    if (
      carRect.top < enemyRect.bottom &&
      carRect.bottom > enemyRect.top &&
      carRect.left < enemyRect.right &&
      carRect.right > enemyRect.left
    ) {
      return true;
    }
  }
  return false;
}

function gameLoop(car, enemies) {
  moveEnemies(enemies);

  if (keys.ArrowLeft && player.x > 0) player.x -= player.speed;
  if (keys.ArrowRight && player.x < 350) player.x += player.speed;
  if (keys.ArrowUp && player.y > 0) player.y -= player.speed;
  if (keys.ArrowDown && player.y < 500) player.y += player.speed;

  car.style.left = player.x + 'px';
  car.style.top = player.y + 'px';

  if (detectCollision(car, enemies)) {
    alert("Game Over! Score: " + player.score);
    window.location.reload();
  } else {
    requestAnimationFrame(() => gameLoop(car, enemies));
  }
}

function startGame() {
  let car = createCar();
  car.style.top = player.y + 'px';
  car.style.left = player.x + 'px';

  let enemies = [createEnemy(-100), createEnemy(-300), createEnemy(-500)];

  requestAnimationFrame(() => gameLoop(car, enemies));
}

startGame();