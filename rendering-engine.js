class RenderingEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext('2d');
    this.environmentWidth = canvas.width;
    this.environmentHeight = canvas.height;
  }

  renderFrame(state) {
    const { agents, obstacles } = state;

    // Clear canvas
    this.context.clearRect(0, 0, this.environmentWidth, this.environmentHeight);

    // Draw environment
    this.drawEnvironment();

    // Draw obstacles
    obstacles.forEach(obstacle => this.drawObstacle(obstacle));

    // Draw agents
    agents.forEach(agent => this.drawAgent(agent));
  }

  drawAgent(agent) {
    const { x, y, vx, vy } = agent;

    const size = 5; // Size of the agent
    const directionAngle = Math.atan2(vy, vx);

    this.context.save();
    this.context.translate(x, y);
    this.context.rotate(directionAngle);

    // Draw agent as a triangle to indicate direction
    this.context.beginPath();
    this.context.moveTo(0, 0); // Tip of the triangle
    this.context.lineTo(-size, -size / 2); // Left corner
    this.context.lineTo(-size, size / 2); // Right corner
    this.context.closePath();

    this.context.fillStyle = '#3498db'; // Blue color for agents
    this.context.fill();

    this.context.restore();
  }

  drawObstacle(obstacle) {
    const { x, y, radius } = obstacle;
    
    this.context.beginPath();
    this.context.arc(x, y, radius, 0, 2 * Math.PI);
    this.context.closePath();

    this.context.fillStyle = '#e74c3c'; // Red color for obstacles
    this.context.fill();
  }

  drawEnvironment() {
    // Optional: Add visual cues for the environment, such as borders or grid lines
    this.context.strokeStyle = '#bdc3c7'; // Light grey for grid lines
    this.context.lineWidth = 0.5;

    for (let x = 0; x <= this.environmentWidth; x += 50) {
      this.context.beginPath();
      this.context.moveTo(x, 0);
      this.context.lineTo(x, this.environmentHeight);
      this.context.stroke();
    }

    for (let y = 0; y <= this.environmentHeight; y += 50) {
      this.context.beginPath();
      this.context.moveTo(0, y);
      this.context.lineTo(this.environmentWidth, y);
      this.context.stroke();
    }
  }
}