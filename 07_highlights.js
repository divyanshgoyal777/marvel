const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function lowPassFilter(bitmap, threshold) {
  const newBitmap = {
    height: bitmap.height,
    width: bitmap.width,
    points: [],
  };

  for (let i = 0; i < bitmap.height; i++) {
    const row = [];
    for (let j = 0; j < bitmap.width; j++) {
      const value = bitmap.points[i][j];
      const filteredValue = value > threshold ? 0 : value;
      row.push(filteredValue);
    }
    newBitmap.points.push(row);
  }

  return newBitmap;
}

function setup() {
  const world = {
    WIDTH: 1000,
    HEIGHT: 400,
    TITLE: "The Highlights",
    FPS: 60,
  };

  const pixelSize = 12;
  const gap = 20;

  const threshold = 150;
  const bitmap = wolverine;
  const lighterBitmap = lowPassFilter(bitmap, threshold);

  const w = wolverine.width * pixelSize;
  const h = wolverine.height * pixelSize;

  const bitmapConfig = [
    { bitmap: wolverine, size: pixelSize, x: 20, y: 20, },
    { bitmap: lighterBitmap, size: pixelSize, x: 20 + w + gap, y: 20, },
    { bitmap: lighterBitmap, size: pixelSize / 2, x: 20 + w * 2 + gap * 2, y: 20, },
    { bitmap: lighterBitmap, size: pixelSize / 2, x: 20 + w * 2 + gap * 2, y: h * 0.5 + gap, }
  ];

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
  r.SetTargetFPS(world.FPS);

  return {
    world,
    bitmapConfig,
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

function calcCoordinate(row, col, size, offSetX, offSetY) {
  const x = col * size + offSetX;
  const y = row * size + offSetY;
  return { x, y };
}

function drawPixel(size, row, col, color, offSetX, offSetY) {
  const coordinate = calcCoordinate(row, col, size, offSetX, offSetY);
  r.DrawRectangle(coordinate.x, coordinate.y, size, size, color);
}

function drawBitmap(bitmap, size, x, y) {
  for (let i = 0; i < bitmap.height; i++) {
    for (let j = 0; j < bitmap.width; j++) {
      const color = getColor(bitmap.points[i][j]);
      drawPixel(size, i, j, color, x, y);
    }
  }
}

function drawPattern(bitmapConfig) {
  for (const config of bitmapConfig) {
    drawBitmap(config.bitmap, config.size, config.x, config.y);
  }
}

function draw(bitmapConfig) {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawPattern(bitmapConfig);

  r.EndDrawing();
}

function teardown() {
  r.CloseWindow();
}

function loop(bitmapConfig) {
  while (!r.WindowShouldClose()) {
    draw(bitmapConfig);
  }
}

function main() {
  const { bitmapConfig } = setup();
  loop(bitmapConfig);
  teardown();
}

main();