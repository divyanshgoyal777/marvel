const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function reverseBitmapRows(bitmap) {
    const newBitmap = {
        height: bitmap.height,
        width: bitmap.width,
        points: [],
    };

    for (let i = bitmap.height - 1; i >= 0; i--) {
        const row = [];
        for (let j = 0; j < bitmap.width; j++) {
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
    world.TITLE = "The Updated Mirror";
    world.FPS = 60;

    const pixelSize = 16;
    const w = wolverine.width * pixelSize;
    const h = wolverine.height * pixelSize;
    const gap = 20;

    const mirroredBitmap = reverseBitmapRows(wolverine);

    const bitmapConfig = [
        { bitmap: mirroredBitmap, size: pixelSize, x: 20, y: 20 },
        { bitmap: wolverine, size: pixelSize / 2, x: 20 + w + gap, y: 20 },
        { bitmap: mirroredBitmap, size: pixelSize / 4, x: 20 + w * 1.5 + gap * 2, y: 20 },
        { bitmap: wolverine, size: pixelSize / 8, x: 20 + w * 1.75 + gap * 3, y: 20 },
        { bitmap: mirroredBitmap, size: pixelSize / 4, x: 20 + w + gap, y: 20 + h * 0.5 + gap },
        { bitmap: wolverine, size: pixelSize / 8, x: 20 + w + gap, y: 20 + h * 0.75 + gap * 2 },
    ];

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
    const world = setup();
    loop(world.bitmapConfig);
    teardown();
}

main();