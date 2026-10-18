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

function cropBitmap(bitmap, startX, startY, endX, endY) {
    const points = [];

    for (let i = startX; i < endX; i++) {
        const row = [];
        for (let j = startY; j < endY; j++) {
            row.push(bitmap.points[i][j]);
        }
        points.push(row);
    }

    return {
        startX,
        startY,
        endX,
        endY,
        points
    };
}

function setup() {
    const world = {
        WIDTH: 1000,
        HEIGHT: 300,
        TITLE: "The Danger Room",
        FPS: 60,
    };

    const pixelSize = 8;
    const w = wolverine.width * pixelSize;
    const h = wolverine.height * pixelSize;

    const rotatedBitmap = rotateRight90(wolverine);
    const rotatedBitmap180 = rotateRight90(rotatedBitmap);
    const rotatedBitmap270 = rotateRight90(rotatedBitmap180);

    const bitmapConfig = [
        { bitmap: cropBitmap(wolverine, 0, 0, wolverine.width, wolverine.height), size: pixelSize, x: 10, y: 10 },
        { bitmap: cropBitmap(wolverine, 0, 0, 30, 15), size: pixelSize, x: 20 + w, y: 10 },
        { bitmap: cropBitmap(rotatedBitmap180, 0, 0, 30, 15), size: pixelSize, x: 30 + w * 1.5, y: 10 },
        { bitmap: cropBitmap(wolverine, 0, 0, 30, 15), size: pixelSize / 2, x: 40 + w * 2, y: 10 },
        { bitmap: cropBitmap(rotatedBitmap, 15, 15, 30, 30), size: pixelSize / 2, x: 40 + w * 1.75, y: 10 + h * 0.3 },
        { bitmap: cropBitmap(rotatedBitmap, 0, 0, 15, 30), size: pixelSize, x: 30 + w * 2.35, y: 10 },
        { bitmap: cropBitmap(rotatedBitmap270, 15, 0, 30, 30), size: pixelSize, x: 30 + w * 2.35, y: 20 },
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

function scaleXY(row, col, size) {
    return { x: col * size, y: row * size };
}

function calcCoordinate(points, offSetX, offSetY) {
    return { x: points.x + offSetX, y: points.y + offSetY };
}

function drawPixel(size, row, col, color, offSetX, offSetY) {
    const coordinate = calcCoordinate(scaleXY(row, col, size), offSetX, offSetY);
    r.DrawRectangle(coordinate.x, coordinate.y, size, size, color);
}

function drawBitmap(bitmap, size, x, y) {
    for (let i = bitmap.startX; i < bitmap.endX; i++) {
        for (let j = bitmap.startY; j < bitmap.endY; j++) {
            const color = getColor(bitmap.points[i - bitmap.startX][j - bitmap.startY]);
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