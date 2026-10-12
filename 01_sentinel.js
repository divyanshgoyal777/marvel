const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function getColor(i, j) {
  return {
    r: wolverine.points[i][j],
    g: wolverine.points[i][j],
    b: wolverine.points[i][j],
    a: 255,
  }
}

function drawWolverine(b) {
  const x = j * b.pixelWidth;
  const y = i * b.pixelHeight;
  r.DrawRectangle(x, y, b.pixelWidth, b.pixelHeight, color);
}

function draw(bitmap) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawWolverine(bitmap);
  for (let i = 0; i < wolverine.points.length; i++) {
    for (let j = 0; j < wolverine.points[0].length; j++) {
      const color = getColor(i, j);
      drawPixel(i, j, color);
    }
  }

  r.EndDrawing();
}

function teardown() {
  r.CloseWindow();
}

function loop(bitmap) {
  while (!r.WindowShouldClose()) {
    // no update!
    draw(bitmap);
  }
}

function setup() {
  const WIDTH = 900;
  const HEIGHT = 900;
  const TITLE = "Sentinel";
  const FPS = 60;
  const pixelWidth = WIDTH / wolverine.width;
  const pixelHeight = HEIGHT / wolverine.height;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(WIDTH, HEIGHT, TITLE);
  r.SetTargetFPS(FPS);

  const bitmap = {
    pixelWidth,
    pixelHeight,
  };

  return bitmap;
}

function main() {
  const bitmap = setup();
  loop(bitmap);
  teardown();
}

main();