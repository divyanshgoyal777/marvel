const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function flipBitmapHorizontally(bitmap) {
  const newBitmap = {
    height: bitmap.height,
    width: bitmap.width,
    points: [],
  };

  for (const row of bitmap.points) {
    newBitmap.points.push(reverseRow(row));
  }

  return newBitmap;
}

function reverseRow(row) {
  const newRow = [];

  for (let i = row.length - 1; i >= 0; i--) {
    newRow.push(row[i]);
  }

  return newRow;
}

function setup() {
  const world = {
    WIDTH: 600,
    HEIGHT: 300,
    TITLE: "The Glass",
    FPS: 60,
  };

  const pixelSize = 10;
  const bitmap = wolverine;
  const reversedBitmap = flipBitmapHorizontally(wolverine);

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

function drawPixel(windowWidth, size, row, col, color, isGlass) {
  const x = isGlass ? col + 20 + windowWidth / 2 : col;
  const y = row * size;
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