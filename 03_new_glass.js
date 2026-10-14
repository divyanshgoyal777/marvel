const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function revereseBitmapCols(bitmap) {
    const newBitmap = [];
    for (const arr of bitmap) {
        newBitmap.push(reverseCol(arr));
    }
    return newBitmap;
}

function reverseCol(col) {
    const newCol = [];
    for (const element of col) {
        newCol.unshift(element);
    }
    return newCol;
}

function setup() {
    const world = {}
    world.WIDTH = 1000;
    world.HEIGHT = 400;
    world.TITLE = "The Glass";
    world.FPS = 60;

    const bitmap = wolverine

    const mirroredBitmap = {};
    mirroredBitmap.height = wolverine.height;
    mirroredBitmap.width = wolverine.width;
    mirroredBitmap.points = revereseBitmapCols(wolverine.points);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
    r.SetTargetFPS(world.FPS);

    return {
        bitmap,
        pixelSize: 12,
        mirroredBitmap,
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

function calcCoordinate(i, j, pixelSize, offSetX = 0, offSetY = 0) {
    const x = j * pixelSize + offSetX;
    const y = i * pixelSize + offSetY;
    return { x, y };
}

function drawPixel(pixelSize, i, j, color, offSetX, offSetY) {
    const coordinate = calcCoordinate(i, j, pixelSize, offSetX, offSetY);
    r.DrawRectangle(coordinate.x, coordinate.y, pixelSize, pixelSize, color);
}

function drawBitmap(bitmap, pixelSize, x, y) {
    for (let i = 0; i < bitmap.height; i++) {
        for (let j = 0; j < bitmap.width; j++) {
            const color = getColor(bitmap.points[i][j]);
            drawPixel(pixelSize, i, j, color, x, y);
        }
    }
}

function draw(bitmap, pixelSize, mirroredBitmap) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    const gap = 20;
    const w = bitmap.width * pixelSize;
    const h = bitmap.height * pixelSize;

    drawBitmap(bitmap, pixelSize, 20, 20);
    drawBitmap(mirroredBitmap, pixelSize, 20 + w + gap, 20);
    drawBitmap(mirroredBitmap, pixelSize / 2, 20 + w * 2 + gap * 2, 20);
    drawBitmap(mirroredBitmap, pixelSize / 2, 20 + w * 2 + gap * 2, h * 0.5 + gap);

    r.EndDrawing();
}

function teardown() {
    r.CloseWindow();
}

function loop(bitmap, pixelSize, mirroredBitmap) {
    while (!r.WindowShouldClose()) {
        // no update!
        draw(bitmap, pixelSize, mirroredBitmap);
    }
}

function main() {
    const world = setup();
    loop(world.bitmap, world.pixelSize, world.mirroredBitmap);
    teardown();
}

main();