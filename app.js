document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('simulation-canvas');
  const agentCountInput = document.getElementById('agent-count');
  const agentCountValue = document.getElementById('agent-count-value');
  const interactionRulesSelect = document.getElementById('interaction-rules');
  const startPauseBtn = document.getElementById('start-pause-btn');

  let simulationEngine = null;
  let renderingEngine = null;
  let chartsManager = null;
  let simulationRunning = false;
  let activeAnimationFrame = null;

  function initializeApp() {
    simulationEngine = new SimulationEngine();
    renderingEngine = new RenderingEngine(canvas);
    chartsManager = new ChartsManager();

    simulationEngine.initializeAgents(parseInt(agentCountInput.value));
    renderingEngine.renderFrame(simulationEngine.getState());
    chartsManager.initializeCharts();

    bindUIControls();
  }

  function bindUIControls() {
    agentCountInput.addEventListener('input', () => {
      agentCountValue.textContent = agentCountInput.value;
      if (!simulationRunning) {
        updateSimulationParams();
      }
    });

    interactionRulesSelect.addEventListener('change', () => {
      simulationEngine.setInteractionRule(interactionRulesSelect.value);
      updateSimulationParams();
    });

    startPauseBtn.addEventListener('click', () => {
      if (simulationRunning) {
        stopSimulation();
      } else {
        startSimulation();
      }
    });

    window.addEventListener('resize', handleResize);

    document.addEventListener('keydown', (event) => {
      if (event.key === ' ') {
        event.preventDefault();
        startPauseBtn.click();
      } else if (event.key === 'r') {
        resetSimulation();
      }
    });
  }

  function updateSimulationParams() {
    simulationEngine.initializeAgents(parseInt(agentCountInput.value));
    renderingEngine.renderFrame(simulationEngine.getState());
  }

  function startSimulation() {
    simulationRunning = true;
    startPauseBtn.textContent = 'Pause Simulation';
    startPauseBtn.style.backgroundColor = '#e74c3c';

    function step() {
      if (!simulationRunning) return;

      simulationEngine.updateEnvironment();
      simulationEngine.updateAgents();
      renderingEngine.renderFrame(simulationEngine.getState());
      chartsManager.updateCharts(simulationEngine.getMetrics());

      activeAnimationFrame = requestAnimationFrame(step);
    }

    if (!activeAnimationFrame) {
      step();
    }
  }

  function stopSimulation() {
    simulationRunning = false;
    startPauseBtn.textContent = 'Start Simulation';
    startPauseBtn.style.backgroundColor = '#1abc9c';

    if (activeAnimationFrame) {
      cancelAnimationFrame(activeAnimationFrame);
      activeAnimationFrame = null;
    }
  }

  function resetSimulation() {
    stopSimulation();
    initializeApp();
  }

  function handleResize() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    renderingEngine.renderFrame(simulationEngine.getState());
  }

  initializeApp();
});
