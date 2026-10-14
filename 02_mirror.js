const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function reverseBitmapRows(bitmap) {
  const mirroredBitmap = {
    height: bitmap.height,
    width: bitmap.width,
    points: [],
    start: bitmap.start,
  };

  for (let i = bitmap.height - 1; i >= 0; i--) {
    const row = [];
    for (let j = 0; j < bitmap.width; j++) {
      row.push(bitmap.points[i][j]);
    }
    mirroredBitmap.points.push(row);
  }
  return mirroredBitmap;
}

function setup() {
  const world = {
    WIDTH: 600,
    HEIGHT: 300,
    TITLE: "The Mirror",
    FPS: 60,
  };

  const bitmap = wolverine;
  bitmap.start = 0;

  const mirroredBitmap = reverseBitmapRows(bitmap);
  mirroredBitmap.start = world.WIDTH / 2 + 20;

  const pixelSize = 10;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
  r.SetTargetFPS(world.FPS);

  return {
    world,
    bitmap,
    pixelSize,
    mirroredBitmap,
  };
}

function getColor(value) {
  return {
    r: value,
    g: value,
    b: value,
    a: 255,
  };
}

function scaleXY(i, j, size) {
  return { x: j * size, y: i * size };
}

function drawPixel(size, i, j, color, start) {
  const scale = scaleXY(i, j, size);
  r.DrawRectangle(scale.x + start, scale.y, size, size, color);
}

function drawBitmap(bitmap, size) {
  for (let i = 0; i < bitmap.height; i++) {
    for (let j = 0; j < bitmap.width; j++) {
      const color = getColor(bitmap.points[i][j]);
      drawPixel(size, i, j, color, bitmap.start);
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
    draw(bitmap, pixelSize, mirroredBitmap);
  }
}

function main() {
  const { bitmap, pixelSize, mirroredBitmap } = setup();
  loop(bitmap, pixelSize, mirroredBitmap);
  teardown();
}

main();