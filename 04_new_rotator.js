const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function rotateRight90(bitmap) {
    const rotatedBitmap = { width: bitmap.width, height: bitmap.height };
    rotatedBitmap.points = [];

    for (let i = 0; i < bitmap.width; i++) {
        const row = [];

        for (let j = bitmap.height - 1; j >= 0; j--) {
            row.push(bitmap.points[j][i]);
        }
        rotatedBitmap.points.push(row);
    }

    return rotatedBitmap;
}

function rotateNTimes(bitmap, n) {
    let afterRotate = bitmap;
    for (let i = 0; i < n; i++) {
        afterRotate = rotateRight90(afterRotate);
    }
    return afterRotate;
}

function setup() {
    const world = {}
    world.WIDTH = 1000;
    world.HEIGHT = 400;
    world.TITLE = "The Rotator";
    world.FPS = 60;

    const bitmap = wolverine;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
    r.SetTargetFPS(world.FPS);

    return {
        pixelSize: 12,
        bitmap,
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

function draw(bitmap, pixelSize) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    const gap = 20;
    const w = bitmap.width * pixelSize;
    const h = bitmap.height * pixelSize;

    drawBitmap(bitmap, pixelSize, 20, 20);
    drawBitmap(rotateNTimes(bitmap, 1), pixelSize, w + gap, 20);
    drawBitmap(rotateNTimes(bitmap, 2), pixelSize / 2, w * 2 + gap * 2, 20);
    drawBitmap(rotateNTimes(bitmap, 3), pixelSize / 2, w * 2 + gap * 2, h * 0.5 + gap);

    r.EndDrawing();
}

function teardown() {
    r.CloseWindow();
}

function loop(bitmap, pixelSize) {
    while (!r.WindowShouldClose()) {
        // no update!
        draw(bitmap, pixelSize);
    }
}

function main() {
    const world = setup();
    loop(world.bitmap, world.pixelSize);
    teardown();
}

main();