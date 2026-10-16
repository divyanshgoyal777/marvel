const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function findAvg(row, col, points) {
  let sum = 0;
  let count = 0;

  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      if (row + i >= 0 && row + i < points.length && col + j >= 0 && col + j < points[row + i].length) {
        sum += points[row + i][col + j];
        count++;
      }
    }
  }

  return sum / count;
}

function addBlur(bitmap) {
  const newBitmap = {
    height: bitmap.height,
    width: bitmap.width,
    points: [],
  };

  for (let i = 0; i < bitmap.width; i++) {
    const row = [];
    for (let j = 0; j < bitmap.height; j++) {
      const avgValue = findAvg(i, j, bitmap.points);
      row.push(avgValue);
    }
    newBitmap.points.push(row);
  }

  return newBitmap;
}

function setup() {
  const world = {};
  world.WIDTH = 400;
  world.HEIGHT = 400;
  world.TITLE = "The Blur";
  world.FPS = 60;

  const pixelSize = 12;

  const w = wolverine.width * pixelSize;
  const h = wolverine.height * pixelSize;

  const firstBlurBitmap = addBlur(wolverine);
  const secondBlurBitmap = addBlur(firstBlurBitmap);
  const thirdBlurBitmap = addBlur(secondBlurBitmap);

  const bitmapConfig = [
    { bitmap: wolverine, size: pixelSize / 2, x: 20, y: 20, },
    { bitmap: firstBlurBitmap, size: pixelSize / 2, x: 30 + w * 0.5, y: 20, },
    { bitmap: secondBlurBitmap, size: pixelSize / 2, x: 20, y: 30 + h * 0.5, },
    { bitmap: thirdBlurBitmap, size: pixelSize / 2, x: 30 + w * 0.5, y: 30 + h * 0.5, }
  ];

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
  r.SetTargetFPS(world.FPS);

  return {
    world,
    bitmapConfig,
  };
}

function getColor(value) {
  return {
    r: value,
    g: value,
    b: value,
    a: 255,
  };
}

function calcCoordinate(i, j, size, offSetX, offSetY) {
  const x = j * size + offSetX;
  const y = i * size + offSetY;
  return { x, y };
}

function drawPixel(size, i, j, color, offSetX, offSetY) {
  const coordinate = calcCoordinate(i, j, size, offSetX, offSetY);
  r.DrawRectangle(coordinate.x, coordinate.y, size, size, color);
}

function drawBitmap(bitmap, size, x, y) {
  for (let i = 0; i < bitmap.height; i++) {
    for (let j = 0; j < bitmap.width; j++) {
      const newColor = getColor(bitmap.points[i][j]);
      drawPixel(size, i, j, newColor, x, y);
    }
  }
}

function drawPattern(bitmapConfig) {
  for (const config of bitmapConfig) {
    drawBitmap(config.bitmap, config.size, config.x, config.y);
  }
}

function draw(bitmapConfig) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawPattern(bitmapConfig);

  r.EndDrawing();
}

function teardown() {
  r.CloseWindow();
}

function loop(bitmapConfig) {
  while (!r.WindowShouldClose()) {
    draw(bitmapConfig);
  }
}

function main() {
  const { bitmapConfig } = setup();
  loop(bitmapConfig);
  teardown();
}

main();