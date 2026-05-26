// initializing canvas and context
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const tileSize = 20;
let score = 0;
let direction = { dx: tileSize, dy: 0 };
let snake = [{ x: 100, y: 100 }];

const food = {
  x: 200,
  y: 200,
  size: tileSize,
  color: "red"
};

// game functions
function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function drawSnake() {
  ctx.fillStyle = "green";
  snake.forEach(segment => {
    ctx.fillRect(segment.x, segment.y, tileSize, tileSize);
  });
}

function drawFood() {
  ctx.fillStyle = food.color;
  ctx.fillRect(food.x, food.y, food.size, food.size);
}

function drawScore() {
  ctx.fillStyle = "black";
  ctx.font = "18px Arial";
  ctx.fillText(`Score: ${score}`, 10, 24);
}

function getRandomFoodPosition() {
  const cols = canvas.width / tileSize;
  const rows = canvas.height / tileSize;
  return {
    x: Math.floor(Math.random() * cols) * tileSize,
    y: Math.floor(Math.random() * rows) * tileSize
  };
}

function placeFood() {
  let position = getRandomFoodPosition();
  while (snake.some(segment => segment.x === position.x && segment.y === position.y)) {
    position = getRandomFoodPosition();
  }
  food.x = position.x;
  food.y = position.y;
}

function resetGame() {
  score = 0;
  direction = { dx: tileSize, dy: 0 };
  snake = [{ x: 100, y: 100 }];
  placeFood();
}

function checkSelfCollision(head) {
  return snake.slice(1).some(segment => segment.x === head.x && segment.y === head.y);
}

function updateSnake() {
  const head = {
    x: snake[0].x + direction.dx,
    y: snake[0].y + direction.dy
  };

  if (head.x < 0) {
    head.x = canvas.width - tileSize;
  } else if (head.x >= canvas.width) {
    head.x = 0;
  }

  if (head.y < 0) {
    head.y = canvas.height - tileSize;
  } else if (head.y >= canvas.height) {
    head.y = 0;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score += 1;
    placeFood();
  } else {
    snake.pop();
  }

  if (checkSelfCollision(head)) {
    resetGame();
  }
}

function gameLoop() {
  clearCanvas();
  updateSnake();
  drawFood();
  drawSnake();
  drawScore();
}


// event listener for keyboard input
window.addEventListener("keydown", (event) => {
  const key = event.key;
  if (key === "ArrowUp" && direction.dy === 0) {
    direction = { dx: 0, dy: -tileSize };
  } else if (key === "ArrowDown" && direction.dy === 0) {
    direction = { dx: 0, dy: tileSize };
  } else if (key === "ArrowLeft" && direction.dx === 0) {
    direction = { dx: -tileSize, dy: 0 };
  } else if (key === "ArrowRight" && direction.dx === 0) {
    direction = { dx: tileSize, dy: 0 };
  }
});

placeFood();
setInterval(gameLoop, 100);


