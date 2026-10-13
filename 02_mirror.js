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

function drawPixel(windowWidth, pixels, i, j, color, isMirror) {
  const x = isMirror ? j + 20 + windowWidth / 2 : j;
  const y = i * pixels.pixelHeight;

  r.DrawRectangle(x, y, pixels.pixelWidth, pixels.pixelHeight, color);
}

function drawBitmap(windowWidth, bitmap, pixels, isMirror) {
  for (let i = 0; i < bitmap.height; i++) {
    for (let j = 0; j < bitmap.width; j++) {
      const row = isMirror ? bitmap.width - i - 1 : i;
      const color = getColor(bitmap.points[row][j]);

      drawPixel(windowWidth, pixels, i, j * pixels.pixelWidth / 2, color, isMirror);
    }
  }
}

function draw(world, bitmap, pixels) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawBitmap(world.WIDTH, bitmap, pixels, false);
  drawBitmap(world.WIDTH, bitmap, pixels, true);

  r.EndDrawing();
}

function teardown() {
  r.CloseWindow();
}

function loop(world, bitmap, pixels) {
  while (!r.WindowShouldClose()) {
    // no update!
    draw(world, bitmap, pixels);
  }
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

  const pixels = {}
  pixels.pixelWidth = 30;
  pixels.pixelHeight = 15;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
  r.SetTargetFPS(world.FPS);

  return {
    world, bitmap, pixels
  };
}

function main() {
  const world = setup();
  loop(world.world, world.bitmap, world.pixels);
  teardown();
}

main();