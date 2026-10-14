const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function reverseBitmapRows(bitmap) {
    const newBitmap = [];
    for (const arr of bitmap) {
        newBitmap.unshift(arr);
    }
    return newBitmap;
}

function setup() {
    const world = {}
    world.WIDTH = 1200;
    world.HEIGHT = 600;
    world.TITLE = "The Mirror";
    world.FPS = 60;

    const mirroredBitmap = {};
    mirroredBitmap.height = wolverine.height;
    mirroredBitmap.width = wolverine.width;
    mirroredBitmap.points = reverseBitmapRows(wolverine.points);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.WIDTH, world.HEIGHT, world.TITLE);
    r.SetTargetFPS(world.FPS);

    return {
        bitmap: wolverine,
        mirroredBitmap,
        pixelSize: 18,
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

function calcCoordinate(i, j, size, offSetX = 0, offSetY = 0) {
    const x = j * size + offSetX;
    const y = i * size + offSetY;
    return { x, y };
}

function drawPixel(size, i, j, color, offSetX, offSetY) {
    const coordinate = calcCoordinate(i, j, size, offSetX, offSetY);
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

function draw(bitmap, pixelSize, mirroredBitmap) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    const gap = 20;
    const w = bitmap.width * pixelSize;
    const h = bitmap.height * pixelSize;

    drawBitmap(mirroredBitmap, pixelSize, 20, 20);
    drawBitmap(bitmap, pixelSize / 2, 20 + w + gap, 20);
    drawBitmap(mirroredBitmap, pixelSize / 4, 20 + w * 1.5 + gap * 2, 20);
    drawBitmap(bitmap, pixelSize / 8, 20 + w * 1.75 + gap * 3, 20);

    drawBitmap(mirroredBitmap, pixelSize / 4, 20 + w + gap, 20 + h * 0.5 + gap);
    drawBitmap(bitmap, pixelSize / 8, 20 + w + gap, 20 + h * 0.75 + gap * 2);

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