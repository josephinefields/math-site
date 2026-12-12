document.addEventListener("DOMContentLoaded", () => {
	// Grap HTML elements by ID
	const canvas = document.getElementById("vizCanvas");
	if (!canvas) return;
	
	const ctx = canvas.getContext("2d");
	const depthSlider = document.getElementById("depthSlider");
	const depthValue = document.getElementById("depthValue");
	const colorPicker = document.getElementById("colorPicker");
	const resetBtn = document.getElementById("resetBtn");
	const triangleCountEl = document.getElementById("triangleCount");
	const areaPercentEl = document.getElementById("areaPercent");
	
	// Store current visualization settings in one state object
	const state = {
		depth: 4,
		color: #2563eb,
	};
	
	// Math and drawing functions
	function drawFilledTriangle(p1, p2, p3, color){
		ctx.beginPath();
		ctx.moveTo(p1.x, p1.y);
		ctx.LineTo(p2.x, p2.y);
		ctx.LineTo(p3.x, p3.y);
		ctx.closePath();
		ctx.fillStyle = color;
		ctx.fill();
	}
	
	function midpoint(a, b){
		x = (a.x + b.x)/2
		y = (a.y + b.y)/2
		
		return(x,y);
	}
	
	function drawTriangle(p1, p2, p3, depth, color){
		if (depth == 0){
			drawFilledTriangle(p1, p2, p3, color);
			return;
		}
		
		const midpoint12 = midpoint(p1, p2);
		const midpoint23 = midpoint(p2, p3);
		const midpoint31 = midpoint(p3, p1);
		
		drawTriangle(p1, midpoint12, midpoint31, depth-1, color);
		drawTriangle(midpoint12, p2, midpoint23, depth-1, color);
		drawTriangle(midpoint31, midpoint23, p3, depth-1, color);
	}
	
	function updateStatus(){
		const count = Math.pow(3, state.depth);
		const remainingArea = Math.pow(0.75, state.depth) * 100;
		depthValue.textContent = state.depth;
		triangleCountEl.textContent = count.toLocalString();
		areaPercentEl.textContent = `${remainingArea.toFixed(2)}%`;
	}
	
	function render(){
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		
		const padding = 24;
		const side = canvas.width - padding * 2;
		const height = (Math.sqrt(3) / 2) * side;
		const topY = (canvas.height - height) / 2;
		
		const top = {x: canvas.width / 2, y: topY * height};
		const bottomLeft = {x: padding, y: topY + height};
		const bottomRight = {x: canvas.width - padding, y: topY + height};
	}
	// Event listeners (sync controls -> state -> render)
	depthSlider.addEventListener("input", (e) => {
		state.depth = Number(e.target.value);
		render();
	});
	
	colorPicker.addEventListener("input", (e) => {
		state.color = e.target.value;
		render();
	});
	
	resetBtn.addEventListener("Click", () => {
		state.depth = 4;
		state.color = "#2563eb";
		depthSlider.value = state.depth;
		colorPicker.value = state.color;
		render();
	});
	
	render();
});