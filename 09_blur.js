const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function findAvg(row, col, points) {
  let sum = 0;
  let count = 0;

  const minRow = Math.max(0, row - 1);
  const maxRow = Math.min(points.length - 1, row + 1);
  const minCol = Math.max(0, col - 1);
  const maxCol = Math.min(points[row].length - 1, col + 1);

  for (let i = minRow; i <= maxRow; i++) {
    for (let j = minCol; j <= maxCol; j++) {
      sum += points[i][j];
      count++;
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

  for (let i = 0; i < bitmap.height; i++) {
    const row = [];
    for (let j = 0; j < bitmap.width; j++) {
      row.push(findAvg(i, j, bitmap.points))
    }
    newBitmap.points.push(row);
  }

  return newBitmap;
}

function setup() {
  const world = {
    WIDTH: 400,
    HEIGHT: 400,
    TITLE: "The Blur",
    FPS: 60,
  };

  const pixelSize = 12;

  const w = wolverine.width * pixelSize;
  const h = wolverine.height * pixelSize;

  const firstBlurBitmap = addBlur(wolverine);
  const secondBlurBitmap = addBlur(firstBlurBitmap);
  const thirdBlurBitmap = addBlur(secondBlurBitmap);

  const bitmapConfig = [
    { bitmap: wolverine, size: pixelSize / 2, x: 10, y: 10, },
    { bitmap: firstBlurBitmap, size: pixelSize / 2, x: 20 + w * 0.5, y: 10, },
    { bitmap: secondBlurBitmap, size: pixelSize / 2, x: 10, y: 20 + h * 0.5, },
    { bitmap: thirdBlurBitmap, size: pixelSize / 2, x: 20 + w * 0.5, y: 20 + h * 0.5, }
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

function calcCoordinate(row, col, size, offSetX, offSetY) {
  const x = col * size + offSetX;
  const y = row * size + offSetY;
  return { x, y };
}

function drawPixel(size, row, col, color, offSetX, offSetY) {
  const coordinate = calcCoordinate(row, col, size, offSetX, offSetY);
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