const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function addColor(bitmap, color) {
  const newBitmap = {
    height: bitmap.height,
    width: bitmap.width,
    points: [],
    color: color,
  };

  for (let i = 0; i < bitmap.width; i++) {
    const row = [];
    for (let j = 0; j < bitmap.height; j++) {
      row.push(bitmap.points[i][j]);
    }
    newBitmap.points.push(row);
  }

  return newBitmap;
}

function setup() {
  const world = {};
  world.WIDTH = 400;
  world.HEIGHT = 400;
  world.TITLE = "The Gene";
  world.FPS = 60;

  const pixelSize = 12;
  const gap = 20;

  const w = wolverine.width * pixelSize;
  const h = wolverine.height * pixelSize;

  const bitmapConfig = [
    { bitmap: wolverine, size: pixelSize / 2, x: 20, y: 20, },
    { bitmap: addColor(wolverine, "red"), size: pixelSize / 2, x: 30 + w * 0.5, y: 20, },
    { bitmap: addColor(wolverine, "green"), size: pixelSize / 2, x: 20, y: 30 + w * 0.5, },
    { bitmap: addColor(wolverine, "blue"), size: pixelSize / 2, x: 30 + w * 0.5, y: 30 + w * 0.5, }
  ];

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
  r.SetTargetFPS(world.FPS);

  return {
    world,
    bitmapConfig,
  };
}

function getColor(value, color) {
  return color ? {
    r: color === "red" ? value : 0,
    g: color === "green" ? value : 0,
    b: color === "blue" ? value : 0,
    a: 255,
  } : {
    r: value, g: value, b: value, a: 255
  }
}

function calcCoordinate(i, j, size, offSetX, offSetY) {
  const x = j * size + offSetX;
  const y = i * size + offSetY;
  return { x, y };
}

function drawPixel(size, i, j, color, offSetX, offSetY) {
  const coordinate = calcCoordinate(i, j, size, offSetX, offSetY);
  r.DrawRectangle(coordinate.x, coordinate.y, size, size, color);
}

function drawBitmap(bitmap, size, x, y, color) {
  for (let i = 0; i < bitmap.height; i++) {
    for (let j = 0; j < bitmap.width; j++) {
      const newColor = getColor(bitmap.points[i][j], bitmap.color);
      drawPixel(size, i, j, newColor, x, y);
    }
  }
}

function drawPattern(bitmapConfig) {
  for (const config of bitmapConfig) {
    drawBitmap(config.bitmap, config.size, config.x, config.y, config.color);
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