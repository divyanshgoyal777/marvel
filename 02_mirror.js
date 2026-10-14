const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function reverseBitmapRows(bitmap) {
  const newBitmap = [];
  for (const arr of bitmap) {
    newBitmap.unshift(arr);
  }
  return newBitmap;
}

function setup() {
  const world = {}
  world.WIDTH = 600;
  world.HEIGHT = 300;
  world.TITLE = "The Mirror";
  world.FPS = 60;

  const bitmap = wolverine;
  bitmap.start = 0;

  const mirroredBitmap = {};
  mirroredBitmap.height = wolverine.height;
  mirroredBitmap.width = wolverine.width;
  mirroredBitmap.points = reverseBitmapRows(wolverine.points);
  mirroredBitmap.start = world.WIDTH / 2 + 20;

  const pixelSize = 10;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
  r.SetTargetFPS(world.FPS);

  return {
    world, bitmap, pixelSize, mirroredBitmap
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

function drawPixel(size, i, j, color, start) {
  const x = j + start;
  const y = i * size;
  r.DrawRectangle(x, y, size, size, color);
}

function drawBitmap(bitmap, size) {
  for (let i = 0; i < bitmap.height; i++) {
    for (let j = 0; j < bitmap.width; j++) {
      const color = getColor(bitmap.points[i][j]);
      drawPixel(size, i, j * size, color, bitmap.start);
    }
  }
}

function draw(bitmap, pixelSize, mirroredBitmap) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawBitmap(bitmap, pixelSize);
  drawBitmap(mirroredBitmap, pixelSize);

  r.EndDrawing();
}

function teardown() {
  r.CloseWindow();
}

function loop(bitmap, pixelSize, mirroredBitmap) {
  while (!r.WindowShouldClose()) {
    // no update!
    draw(bitmap, pixelSize, mirroredBitmap);
  }
}

function main() {
  const world = setup();
  loop(world.bitmap, world.pixelSize, world.mirroredBitmap);
  teardown();
}

main();