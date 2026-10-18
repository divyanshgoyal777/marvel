const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function setup() {
  const world = {};
  world.WIDTH = 900;
  world.HEIGHT = 900;
  world.TITLE = "The Sentinel";
  world.FPS = 60;

  const bitmap = wolverine;

  const pixelSize = 30;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
  r.SetTargetFPS(world.FPS);

  return {
    bitmap, pixelSize
  };
}

function getColor(value) {
  return {
    r: value,
    g: value,
    b: value,
    a: 255,
  }
}

function scaleXY(row, col, size) {
  return { x: col * size, y: row * size };
}

function drawPixel(size, row, col, color) {
  const scale = scaleXY(row, col, size);
  r.DrawRectangle(scale.x, scale.y, size, size, color);
}

function drawBitmap(bitmap, size) {
  for (let i = 0; i < bitmap.height; i++) {
    for (let j = 0; j < bitmap.width; j++) {
      const color = getColor(bitmap.points[i][j]);
      drawPixel(size, i, j, color);
    }
  }
}

function draw(bitmap, pixelSize) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawBitmap(bitmap, pixelSize);

  r.EndDrawing();
}

function teardown() {
  r.CloseWindow();
}

function loop(bitmap, pixelSize) {
  while (!r.WindowShouldClose()) {
    // no update!
    draw(bitmap, pixelSize);
  }
}

function main() {
  const world = setup();
  loop(world.bitmap, world.pixelSize);
  teardown();
}

main();