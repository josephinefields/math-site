document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("vizCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const depthSlider = document.getElementById("depthSlider");
  const depthValue = document.getElementById("depthValue");
  const colorPicker = document.getElementById("colorPicker");
  const resetBtn = document.getElementById("resetBtn");
  const triangleCountEl = document.getElementById("triangleCount");
  const areaPercentEl = document.getElementById("areaPercent");

  const DEFAULT_DEPTH = 4;
  const DEFAULT_COLOR = "#73000a";

  const state = {
    depth: DEFAULT_DEPTH,
    color: DEFAULT_COLOR,
  };

  function drawFilledTriangle(p1, p2, p3, color) {
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.lineTo(p3.x, p3.y);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function midpoint(a, b) {
    return {
      x: (a.x + b.x) / 2,
      y: (a.y + b.y) / 2,
    };
  }

  function drawSierpinski(p1, p2, p3, depth, color) {
    if (depth === 0) {
      drawFilledTriangle(p1, p2, p3, color);
      return;
    }

    const m12 = midpoint(p1, p2);
    const m23 = midpoint(p2, p3);
    const m31 = midpoint(p3, p1);

    drawSierpinski(p1, m12, m31, depth - 1, color);
    drawSierpinski(m12, p2, m23, depth - 1, color);
    drawSierpinski(m31, m23, p3, depth - 1, color);
  }

  function updateStats() {
    const count = Math.pow(3, state.depth);
    const remainingArea = Math.pow(0.75, state.depth) * 100;

    depthValue.textContent = state.depth;
    triangleCountEl.textContent = count.toLocaleString();
    areaPercentEl.textContent = `${remainingArea.toFixed(2)}%`;
  }

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const padding = 24;
    const side = canvas.width - padding * 2;
    const height = (Math.sqrt(3) / 2) * side;
    const topY = (canvas.height - height) / 2;

    const top = { x: canvas.width / 2, y: topY };
    const bottomLeft = { x: padding, y: topY + height };
    const bottomRight = { x: canvas.width - padding, y: topY + height };

    drawSierpinski(top, bottomLeft, bottomRight, state.depth, state.color);
    updateStats();
  }

  depthSlider.addEventListener("input", (e) => {
    state.depth = Number(e.target.value);
    render();
  });

  colorPicker.addEventListener("input", (e) => {
    state.color = e.target.value;
    render();
  });

  resetBtn.addEventListener("click", () => {
    state.depth = DEFAULT_DEPTH;
    state.color = DEFAULT_COLOR;
    depthSlider.value = DEFAULT_DEPTH;
    colorPicker.value = DEFAULT_COLOR;
    render();
  });

  render();
});