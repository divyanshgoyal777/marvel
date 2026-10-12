const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function getColor(i, j, bitmap) {
  return {
    r: bitmap.points[i][j],
    g: bitmap.points[i][j],
    b: bitmap.points[i][j],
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

  for (let i = 0; i < bitmap.points.length; i++) {
    for (let j = 0; j < bitmap.points[i].length; j++) {
      const color = getColor(i, j, bitmap);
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
    bitmap, pixels, world
  };
}

function main() {
  const { bitmap, pixels } = setup();
  loop(bitmap, pixels);
  teardown();
}

main();