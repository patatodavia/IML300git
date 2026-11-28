// Stable replacement for Blob2.js: slow, drifting neon-green blobs on black.
// Uses p5 global mode. The canvas is created once and only resized on window
// resize (the blobs are never regenerated), so nothing blinks or reloads.

var blobs = [];

function setup() {
  pixelDensity(1);            // keeps it light on high-resolution screens
  createCanvas(windowWidth, windowHeight);
  frameRate(30);
  noiseDetail(3, 0.5);

  for (var i = 0; i < 6; i++) {
    blobs.push({
      x: random(0.1, 0.9),    // position as a fraction of the window
      y: random(0.1, 0.9),
      size: random(0.12, 0.26),
      seed: random(1000),
      speed: random(0.0006, 0.0016)
    });
  }
}

function draw() {
  background(0);
  var t = frameCount;

  for (var i = 0; i < blobs.length; i++) {
    var b = blobs[i];

    // slow wandering motion, wrapped smoothly with noise
    var cx = (noise(b.seed, t * b.speed) * 1.2 - 0.1) * width;
    var cy = (noise(b.seed + 50, t * b.speed) * 1.2 - 0.1) * height;
    var r = b.size * min(width, height);

    fill(0, 255, 34, 22);
    stroke(145, 249, 150, 90);
    strokeWeight(1.5);

    beginShape();
    for (var a = 0; a < TWO_PI; a += TWO_PI / 80) {
      // sample noise on a circle so the shape closes with no seam
      var nx = cos(a) * 0.8 + 10;
      var ny = sin(a) * 0.8 + 10;
      var wobble = noise(nx + b.seed, ny, t * 0.004);
      var rr = r * (0.65 + wobble * 0.7);
      vertex(cx + cos(a) * rr, cy + sin(a) * rr);
    }
    endShape(CLOSE);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);   // resize only; never reset the blobs
}
