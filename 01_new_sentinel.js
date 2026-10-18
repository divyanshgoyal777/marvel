const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function setup() {
    const world = {}
    world.WIDTH = 1000;
    world.HEIGHT = 550;
    world.TITLE = "The Updated Sentinel";
    world.FPS = 60;

    const pixelSize = 16;
    const w = wolverine.width * pixelSize;
    const h = wolverine.height * pixelSize;

    const bitmapConfig = [
        { size: pixelSize, x: 10, y: 10 },
        { size: pixelSize / 2, x: 20 + w, y: 10 },
        { size: pixelSize / 4, x: 30 + w * 1.5, y: 10 },
        { size: pixelSize / 8, x: 40 + w * 1.75, y: 10 },
        { size: pixelSize / 4, x: 20 + w, y: 20 + h * 0.5 },
        { size: pixelSize / 8, x: 20 + w, y: 30 + h * 0.75 },
    ]

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
    r.SetTargetFPS(world.FPS);

    return {
        bitmap: wolverine,
        bitmapConfig,
    };
}

function getColor(value) {
    return {
        r: value,
        g: value,
        b: value,
        a: 255,
    }
}

function scaleXY(row, col, size) {
    return { x: col * size, y: row * size };
}

function calcCoordinate(points, offSetX, offSetY) {
    return { x: points.x + offSetX, y: points.y + offSetY };
}

function drawPixel(row, col, size, color, offSetX, offSetY) {
    const coordinate = calcCoordinate(scaleXY(row, col, size), offSetX, offSetY);
    r.DrawRectangle(coordinate.x, coordinate.y, size, size, color);
}

function drawBitmap(bitmap, size, x, y) {
    for (let i = 0; i < bitmap.height; i++) {
        for (let j = 0; j < bitmap.width; j++) {
            const color = getColor(bitmap.points[i][j]);
            drawPixel(i, j, size, color, x, y);
        }
    }
}

function drawPattern(bitmap, bitmapConfig) {
    for (const config of bitmapConfig) {
        drawBitmap(bitmap, config.size, config.x, config.y);
    }
}

function draw(bitmap, bitmapConfig) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    drawPattern(bitmap, bitmapConfig);

    r.EndDrawing();
}

function teardown() {
    r.CloseWindow();
}

function loop(bitmap, bitmapConfig) {
    while (!r.WindowShouldClose()) {
        // no update!
        draw(bitmap, bitmapConfig);
    }
}

function main() {
    const world = setup();
    loop(world.bitmap, world.bitmapConfig);
    teardown();
}

main();