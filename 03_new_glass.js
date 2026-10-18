const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function flipBitmapHorizontally(bitmap) {
    const newBitmap = {
        height: bitmap.height,
        width: bitmap.width,
        points: [],
    };

    for (const row of bitmap.points) {
        newBitmap.points.push(reverseRow(row));
    }

    return newBitmap;
}

function reverseRow(row) {
    const newRow = [];

    for (let i = row.length - 1; i >= 0; i--) {
        newRow.push(row[i]);
    }

    return newRow;
}

function setup() {
    const world = {
        WIDTH: 1000,
        HEIGHT: 400,
        TITLE: "The Updated Glass",
        FPS: 60,
    };

    const pixelSize = 12;
    const gap = 20;

    const bitmap = wolverine;
    const mirroredBitmap = flipBitmapHorizontally(bitmap);

    const w = bitmap.width * pixelSize;
    const h = bitmap.height * pixelSize;

    const bitmapConfig = [
        { bitmap, size: pixelSize, x: 20, y: 20, },
        { bitmap: mirroredBitmap, size: pixelSize, x: 20 + w + gap, y: 20, },
        { bitmap: mirroredBitmap, size: pixelSize / 2, x: 20 + w * 2 + gap * 2, y: 20, },
        { bitmap: mirroredBitmap, size: pixelSize / 2, x: 20 + w * 2 + gap * 2, y: h * 0.5 + gap, }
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