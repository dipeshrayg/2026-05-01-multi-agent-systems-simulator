class SimulationEngine {
  constructor() {
    this.agents = [];
    this.obstacles = [];
    this.interactionRule = 'flocking';
    this.environment = {
      width: 800,
      height: 600
    };

    this.initializeObstacles();
  }

  initializeAgents(agentCount) {
    this.agents = [];
    for (let i = 0; i < agentCount; i++) {
      this.agents.push({
        x: Math.random() * this.environment.width,
        y: Math.random() * this.environment.height,
        vx: Math.random() * 2 - 1,
        vy: Math.random() * 2 - 1
      });
    }
  }

  initializeObstacles() {
    // Initialize some default obstacles; can be expanded dynamically
    this.obstacles = [
      { x: 200, y: 300, radius: 30 },
      { x: 400, y: 150, radius: 40 },
      { x: 600, y: 450, radius: 25 }
    ];
  }

  setInteractionRule(rule) {
    this.interactionRule = rule;
  }

  updateEnvironment() {
    // Update environment, such as repositioning dynamic obstacles (if any).
    // For now, obstacles remain static, but this can be expanded in the future.
  }

  updateAgents() {
    for (let agent of this.agents) {
      this.applyBoidsRules(agent);
      this.handleObstacleAvoidance(agent);

      // Update agent position based on velocity
      agent.x += agent.vx;
      agent.y += agent.vy;

      // Keep agents within boundaries
      if (agent.x < 0 || agent.x > this.environment.width) agent.vx *= -1;
      if (agent.y < 0 || agent.y > this.environment.height) agent.vy *= -1;
    }
  }

  applyBoidsRules(agent) {
    if (this.interactionRule === 'flocking') {
      // Placeholder: Basic flocking algorithm
      let alignment = { vx: 0, vy: 0 };
      let cohesion = { x: 0, y: 0 };
      let separation = { vx: 0, vy: 0 };
      let neighborCount = 0;

      const perceptionRadius = 50;

      for (let other of this.agents) {
        if (other !== agent) {
          const distance = Math.hypot(agent.x - other.x, agent.y - other.y);
          if (distance < perceptionRadius) {
            // Alignment: Match velocity with nearby agents
            alignment.vx += other.vx;
            alignment.vy += other.vy;

            // Cohesion: Move towards the center of nearby agents
            cohesion.x += other.x;
            cohesion.y += other.y;

            // Separation: Avoid crowding nearby agents
            if (distance < perceptionRadius / 2) {
              separation.vx -= other.x - agent.x;
              separation.vy -= other.y - agent.y;
            }

            neighborCount++;
          }
        }
      }

      if (neighborCount > 0) {
        // Average alignment velocity
        alignment.vx /= neighborCount;
        alignment.vy /= neighborCount;

        // Average cohesion position
        cohesion.x /= neighborCount;
        cohesion.y /= neighborCount;
        cohesion.x = (cohesion.x - agent.x) * 0.05;
        cohesion.y = (cohesion.y - agent.y) * 0.05;

        // Combine behaviors
        agent.vx += alignment.vx * 0.05 + cohesion.x + separation.vx * 0.05;
        agent.vy += alignment.vy * 0.05 + cohesion.y + separation.vy * 0.05;
      }
    } else if (this.interactionRule === 'resource-collection') {
      // Placeholder: Resource collection logic can be implemented here
      // Could involve moving toward resources or clusters of interest
    }

    // Limit speed to prevent erratic movement
    const maxSpeed = 3;
    const speed = Math.hypot(agent.vx, agent.vy);
    if (speed > maxSpeed) {
      agent.vx = (agent.vx / speed) * maxSpeed;
      agent.vy = (agent.vy / speed) * maxSpeed;
    }
  }

  handleObstacleAvoidance(agent) {
    for (let obstacle of this.obstacles) {
      const distance = Math.hypot(agent.x - obstacle.x, agent.y - obstacle.y);
      const safeDistance = obstacle.radius + 20; // Safe distance from obstacle

      if (distance < safeDistance) {
        // Push agent away from the obstacle
        agent.vx += (agent.x - obstacle.x) / distance;
        agent.vy += (agent.y - obstacle.y) / distance;
      }
    }
  }

  getState() {
    return {
      agents: this.agents,
      obstacles: this.obstacles,
      environment: this.environment
    };
  }

  getMetrics() {
    // Example metrics: average speed, clustering
    const speeds = this.agents.map(agent => Math.hypot(agent.vx, agent.vy));
    const averageSpeed = speeds.reduce((sum, speed) => sum + speed, 0) / speeds.length;

    const clustering = this.agents.reduce((sum, agent) => {
      let neighborCount = 0;
      for (let other of this.agents) {
        if (other !== agent) {
          const distance = Math.hypot(agent.x - other.x, agent.y - other.y);
          if (distance < 50) neighborCount++;
        }
      }
      return sum + neighborCount;
    }, 0) / this.agents.length;

    return {
      averageSpeed,
      clustering
    };
  }
}

// Expose SimulationEngine class to the main application
window.SimulationEngine = SimulationEngine;