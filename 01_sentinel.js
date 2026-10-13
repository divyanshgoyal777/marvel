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

function drawPixel(pixels, i, j, color) {
  const x = j * pixels.pixelWidth;
  const y = i * pixels.pixelHeight;
  r.DrawRectangle(x, y, pixels.pixelWidth, pixels.pixelHeight, color);
}

function draw(bitmap, pixels) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  for (let i = 0; i < bitmap.height; i++) {
    for (let j = 0; j < bitmap.width; j++) {
      const color = getColor(bitmap.points[i][j]);
      drawPixel(pixels, i, j, color);
    }
  }

  r.EndDrawing();
}

function teardown() {
  r.CloseWindow();
}

function loop(bitmap, pixels) {
  while (!r.WindowShouldClose()) {
    // no update!
    draw(bitmap, pixels);
  }
}

function setup() {
  const world = {}
  world.WIDTH = 900;
  world.HEIGHT = 900;
  world.TITLE = "The Sentinel";
  world.FPS = 60;

  const bitmap = {};
  bitmap.height = wolverine.height;
  bitmap.width = wolverine.width;
  bitmap.points = wolverine.points;

  const pixels = {}
  pixels.pixelWidth = world.WIDTH / bitmap.width;
  pixels.pixelHeight = world.HEIGHT / bitmap.height;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
  r.SetTargetFPS(world.FPS);

  return {
    bitmap, pixels
  };
}

function main() {
  const world = setup();
  loop(world.bitmap, world.pixels);
  teardown();
}

main();