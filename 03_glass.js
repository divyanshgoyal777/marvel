const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function revereseBitmapCols(bitmap) {
  const newBitmap = [];
  for (const arr of bitmap) {
    newBitmap.push(reverseCol(arr));
  }
  return newBitmap;
}

function reverseCol(col) {
  const newCol = [];
  for (const element of col) {
    newCol.unshift(element);
  }
  return newCol;
}

function setup() {
  const world = {}
  world.WIDTH = 600;
  world.HEIGHT = 300;
  world.TITLE = "The Mirror";
  world.FPS = 60;

  const bitmap = wolverine;

  const reversedBitmap = {};
  reversedBitmap.height = wolverine.height;
  reversedBitmap.width = wolverine.width;
  reversedBitmap.points = revereseBitmapCols(wolverine.points);

  const pixelSize = 10;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
  r.SetTargetFPS(world.FPS);

  return {
    world, bitmap, pixelSize, reversedBitmap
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

function drawPixel(windowWidth, size, i, j, color, isGlass) {
  const x = isGlass ? j + 20 + windowWidth / 2 : j;
  const y = i * size;
  r.DrawRectangle(x, y, size, size, color);
}

function drawBitmap(windowWidth, bitmap, size, isGlass) {
  for (let i = 0; i < bitmap.height; i++) {
    for (let j = 0; j < bitmap.width; j++) {
      const color = getColor(bitmap.points[i][j]);
      drawPixel(windowWidth, size, i, j * size, color, isGlass);
    }
  }
}

function draw(world, bitmap, pixelSize, reversedBitmap) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawBitmap(world.WIDTH, bitmap, pixelSize, false);
  drawBitmap(world.WIDTH, reversedBitmap, pixelSize, true);

  r.EndDrawing();
}

function teardown() {
  r.CloseWindow();
}

function loop(world, bitmap, pixelSize, reversedBitmap) {
  while (!r.WindowShouldClose()) {
    // no update!
    draw(world, bitmap, pixelSize, reversedBitmap);
  }
}

function main() {
  const world = setup();
  loop(world.world, world.bitmap, world.pixelSize, world.reversedBitmap);
  teardown();
}

main();