const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function getColor(value) {
  return {
    r: value,
    g: value,
    b: value,
    a: 255,
  }
}

function drawPixel(windowWidth, pixels, i, j, color, isGlass) {
  const x = isGlass ? j + 20 + windowWidth / 2 : j;
  const y = i * pixels.pixelHeight;
  r.DrawRectangle(x, y, pixels.pixelWidth, pixels.pixelHeight, color);
}

function drawBitmap(windowWidth, bitmap, pixels, isGlass) {
  for (let i = 0; i < bitmap.height; i++) {
    for (let j = 0; j < bitmap.width; j++) {
      const color = getColor(bitmap.points[i][j]);
      drawPixel(windowWidth, pixels, i, j * pixels.pixelWidth / 2, color, isGlass);
    }
  }
}

function draw(world, bitmap, pixels, reversedBitmap) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawBitmap(world.WIDTH, bitmap, pixels, false);
  drawBitmap(world.WIDTH, reversedBitmap, pixels, true);

  r.EndDrawing();
}

function teardown() {
  r.CloseWindow();
}

function loop(world, bitmap, pixels, reversedBitmap) {
  while (!r.WindowShouldClose()) {
    // no update!
    draw(world, bitmap, pixels, reversedBitmap);
  }
}

function revereseBitmapCols(bitmap) {
  const newBitmap = [];
  for (let i = 0; i < bitmap.length; i++) {
    const row = [];
    for (let j = bitmap[i].length - 1; j >= 0; j--) {
      row.push(bitmap[i][j]);
    }
    newBitmap.push(row);
  }

  return newBitmap;
}

function setup() {
  const world = {}
  world.WIDTH = 920;
  world.HEIGHT = 450;
  world.TITLE = "The Mirror";
  world.FPS = 60;

  const bitmap = {};
  bitmap.height = wolverine.height;
  bitmap.width = wolverine.width;
  bitmap.points = wolverine.points;


  const reversedBitmap = {};
  reversedBitmap.height = wolverine.height;
  reversedBitmap.width = wolverine.width;
  reversedBitmap.points = revereseBitmapCols(wolverine.points);

  const pixels = {}
  pixels.pixelWidth = 30;
  pixels.pixelHeight = 15;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
  r.SetTargetFPS(world.FPS);

  return {
    world, bitmap, pixels, reversedBitmap
  };
}

function main() {
  const world = setup();
  loop(world.world, world.bitmap, world.pixels, world.reversedBitmap);
  teardown();
}

main();