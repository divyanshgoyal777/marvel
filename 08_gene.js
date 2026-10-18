const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function getGrayScale(value) {
  return { r: value, g: value, b: value, a: 255, };
}

function getRedColor(value) {
  return { r: value, g: 0, b: 0, a: 255 };
}

function getGreenColor(value) {
  return { r: 0, g: value, b: 0, a: 255 };
}

function getBlueColor(value) {
  return { r: 0, g: 0, b: value, a: 255 };
}

function drawRedBitmap(bitmap, size, x, y) {
  drawBitmap(bitmap, size, x, y, getRedColor);
}

function drawGreenBitmap(bitmap, size, x, y) {
  drawBitmap(bitmap, size, x, y, getGreenColor);
}

function drawBlueBitmap(bitmap, size, x, y) {
  drawBitmap(bitmap, size, x, y, getBlueColor);
}

function setup() {
  const world = {
    WIDTH: 400,
    HEIGHT: 400,
    TITLE: "The Gene",
    FPS: 60,
  };

  const pixelSize = 12;
  const w = wolverine.width * pixelSize;

  const bitmapConfig = [
    { bitmap: wolverine, size: pixelSize / 2, x: 10, y: 10, draw: drawBitmap },
    { bitmap: wolverine, size: pixelSize / 2, x: 20 + w * 0.5, y: 10, draw: drawRedBitmap },
    { bitmap: wolverine, size: pixelSize / 2, x: 10, y: 20 + w * 0.5, draw: drawGreenBitmap },
    { bitmap: wolverine, size: pixelSize / 2, x: 20 + w * 0.5, y: 20 + w * 0.5, draw: drawBlueBitmap }
  ];

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
  r.SetTargetFPS(world.FPS);

  return {
    world,
    bitmapConfig,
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

function drawBitmap(bitmap, size, x, y, colorFunction = getGrayScale) {
  for (let i = 0; i < bitmap.height; i++) {
    for (let j = 0; j < bitmap.width; j++) {
      const value = bitmap.points[i][j];
      const color = colorFunction(value);
      drawPixel(size, i, j, color, x, y);
    }
  }
}

function drawPattern(bitmapConfig) {
  for (const config of bitmapConfig) {
    config.draw(config.bitmap, config.size, config.x, config.y);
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