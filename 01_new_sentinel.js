const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function setup() {
    const world = {}
    world.WIDTH = 1000;
    world.HEIGHT = 550;
    world.TITLE = "The Sentinel";
    world.FPS = 60;

    const pixelSize = 16;
    const gap = 20;
    const w = wolverine.width * pixelSize;
    const h = wolverine.height * pixelSize;

    const bitmapConfig = [
        { size: pixelSize, x: 20, y: 20 },
        { size: pixelSize / 2, x: 20 + w + gap, y: 20 },
        { size: pixelSize / 4, x: 20 + w * 1.5 + gap * 2, y: 20 },
        { size: pixelSize / 8, x: 20 + w * 1.75 + gap * 3, y: 20 },
        { size: pixelSize / 4, x: 20 + w + gap, y: 20 + h * 0.5 + gap },
        { size: pixelSize / 8, x: 20 + w + gap, y: 20 + h * 0.75 + gap * 2 },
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
    for (let i = 0; i < bitmap.height; i++) {
        for (let j = 0; j < bitmap.width; j++) {
            const color = getColor(bitmap.points[i][j]);
            drawPixel(size, i, j, color, x, y);
        }
    }
}

function drawPattern(bitmap, bitmapConfig) {
    for (const b of bitmapConfig) {
        drawBitmap(bitmap, b.size, b.x, b.y);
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