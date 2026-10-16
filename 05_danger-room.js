const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function cropBitmap(bitmap, startI, startJ, endI, endJ) {
  const newBitmap = {
    startI: startI,
    endI: endI,
    startJ: startJ,
    endJ: endJ,
    points: [],
  };

  for (let i = startI; i < endI; i++) {
    const row = [];
    for (let j = startJ; j < endJ; j++) {
      row.push(bitmap.points[i][j]);
    }
    newBitmap.points.push(row);
  }
  return newBitmap;
}

function setup() {
  const world = {};
  world.WIDTH = 1200;
  world.HEIGHT = 600;
  world.TITLE = "The Danger Room";
  world.FPS = 60;

  const pixelSize = 16;
  const w = wolverine.width * pixelSize;
  const h = wolverine.height * pixelSize;
  const gap = 20;


  const bitmapConfig = [
    { bitmap: cropBitmap(wolverine, 0, 0, wolverine.width, wolverine.height), size: pixelSize, x: 20, y: 20 },
    { bitmap: cropBitmap(wolverine, 0, 0, 15, 15), size: pixelSize, x: 20 + w + gap, y: 20 },
    { bitmap: cropBitmap(wolverine, 0, 0, 15, 15), size: pixelSize, x: 20 + w * 1.65 + gap, y: 20 },
    { bitmap: cropBitmap(wolverine, 0, 0, 15, 15), size: Math.ceil(pixelSize / 3), x: 20 + w + gap, y: 20 + w * 0.6 + gap },
    { bitmap: cropBitmap(wolverine, 5, 5, 20, 20), size: Math.ceil(pixelSize / 3), x: 20 + w * 1.4 + gap, y: 20 + w * 0.6 + gap },
    { bitmap: cropBitmap(wolverine, 0, 0, 15, 15), size: Math.ceil(pixelSize / 3), x: 20 + w * 1.65 + gap, y: 20 + w * 0.6 + gap },
    // { bitmap: mirroredBitmap, size: pixelSize / 4, x: 20 + w + gap, y: 20 + h * 0.5 + gap },
    // { bitmap: wolverine, size: pixelSize / 8, x: 20 + w + gap, y: 20 + h * 0.75 + gap * 2 },
  ];
  console.log(bitmapConfig[4])
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
  r.SetTargetFPS(world.FPS);

  return {
    bitmapConfig,
  };
}

function getColor(value) {
  return {
    r: value,
    g: value,
    b: value,
    a: 255
  };
}

function scaleXY(i, j, size) {
  return { x: j * size, y: i * size };
}

function calcCoordinate(points, offSetX, offSetY) {
  return { x: points.x + offSetX, y: points.y + offSetY };
}

function drawPixel(size, i, j, color, offSetX, offSetY) {
  const coordinate = calcCoordinate(scaleXY(i, j, size), offSetX, offSetY);
  r.DrawRectangle(coordinate.x, coordinate.y, size, size, color);
}

function drawBitmap(bitmap, size, x, y) {
  for (let i = bitmap.startI; i < bitmap.endI; i++) {
    for (let j = bitmap.startJ; j < bitmap.endJ; j++) {
      const color = getColor(bitmap.points[i - bitmap.startI][j - bitmap.startJ]);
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
  const world = setup();
  loop(world.bitmapConfig);
  teardown();
}

main();