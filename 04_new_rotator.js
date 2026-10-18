const r = require("raylib");
const { wolverine } = require("./wolverine.js");

function rotateRight90(bitmap) {
    const rotatedBitmap = {
        width: bitmap.height,
        height: bitmap.width,
        points: [],
    };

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
    let rotatedBitmap = bitmap;

    for (let i = 0; i < n; i++) {
        rotatedBitmap = rotateRight90(rotatedBitmap);
    }

    return rotatedBitmap;
}

function setup() {
    const world = {
        WIDTH: 1000,
        HEIGHT: 400,
        TITLE: "The Updated Rotator",
        FPS: 60,
    };

    const bitmap = wolverine;
    const pixelSize = 12;
    const gap = 20;

    const w = bitmap.width * pixelSize;
    const h = bitmap.height * pixelSize;

    const bitmapConfig = [
        { bitmap: rotateNTimes(bitmap, 0), size: pixelSize, x: 20, y: 20 },
        { bitmap: rotateNTimes(bitmap, 1), size: pixelSize, x: w + gap, y: 20 },
        { bitmap: rotateNTimes(bitmap, 2), size: pixelSize / 2, x: w * 2 + gap * 2, y: 20 },
        { bitmap: rotateNTimes(bitmap, 3), size: pixelSize / 2, x: w * 2 + gap * 2, y: h * 0.5 + gap }
    ];

    // const bitmapConfig = [
    //     { bitmap: bitmap, size: pixelSize, x: 20, y: 20 },
    //     { bitmap: rotateRight90(bitmap), size: pixelSize, x: w + gap, y: 20 },
    //     { bitmap: rotateRight90(rotateRight90(bitmap)), size: pixelSize / 2, x: w * 2 + gap * 2, y: 20 },
    //     { bitmap: rotateRight90(rotateRight90(rotateRight90(bitmap))), size: pixelSize / 2, x: w * 2 + gap * 2, y: h * 0.5 + gap }
    // ];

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
        a: 255,
    };
}

function scaleXY(row, col, size) {
    return { x: col * size, y: row * size, };
}

function calcCoordinate(points, offSetX, offSetY) {
    return { x: points.x + offSetX, y: points.y + offSetY, };
}

function drawPixel(size, row, col, color, offSetX, offSetY) {
    const coordinate = calcCoordinate(scaleXY(row, col, size), offSetX, offSetY);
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