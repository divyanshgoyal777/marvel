const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function flipBitmapVertically(bitmap) {
  const mirroredBitmap = {
    height: bitmap.height,
    width: bitmap.width,
    points: [],
    start: {
      x: 0, y: 0,
    },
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

  const pixelSize = 10;

  const bitmap = {
    height: wolverine.height,
    width: wolverine.width,
    points: wolverine.points,
    start: {
      x: 0,
      y: 0,
    },
  };

  const mirroredBitmap = flipBitmapVertically(bitmap);
  mirroredBitmap.start.x = world.WIDTH / 2 + 20;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
  r.SetTargetFPS(world.FPS);

  return {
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

function scaleXY(row, col, size) {
  return { x: col * size, y: row * size };
}

function drawPixel(size, row, col, color, start) {
  const scale = scaleXY(row, col, size);
  r.DrawRectangle(scale.x + start.x, scale.y + start.y, size, size, color);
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