# Multi-Agent Systems Simulator

## Overview
The **Multi-Agent Systems Simulator** is a browser-based application designed to simulate the emergent behavior of interacting agents in a dynamic environment. Powered by algorithms like flocking behavior and swarm intelligence, the simulator showcases concepts such as obstacle avoidance and real-time metrics visualization.

The project demonstrates advanced algorithmic techniques by simulating how individual agents interact based on local rules, leading to complex global behaviors. It also includes an intuitive user interface for controlling simulation parameters and observing dynamic results.

---

## Features

### Core Simulation
- **Emergent Behavior:** Simulates complex behaviors arising from simple interaction rules.
- **Swarm Intelligence:** Implements the Boids algorithm for flocking.
- **Dynamic Obstacle Avoidance:** Agents detect and avoid obstacles in real time.
- **Resource Collection:** Simulates agents interacting with resources.

### Visualization
- **Canvas-based Rendering:** Real-time visualization of agents and their interactions.
- **Dynamic Charts:** Integration with Chart.js for live tracking of simulation metrics, such as average speed and clustering levels.

### Interactive UI
- **Agent Count Slider:** Adjust the number of agents dynamically.
- **Interaction Rule Selection:** Choose between different rule sets (e.g., flocking and resource collection).
- **Simulation Control:** Start or pause the simulation with a single button.

---

## How It Works
The simulator is built on modular components:

1. **Simulation Engine**
   - Manages agents, rules, and environment updates.
   - Implements algorithms like flocking and obstacle avoidance.

2. **Rendering Engine**
   - Visualizes agents, obstacles, and the environment using Canvas 2D.
   - Displays agents as directional triangles and obstacles as circles.

3. **Charts Manager**
   - Uses the Chart.js library for real-time metrics visualization.
   - Tracks metrics like average speed and clustering levels.

4. **User Interface**
   - Interactive controls for customizing the simulation: sliders, dropdown menus, and buttons.

---

## Controls

### Number of Agents
Use the slider to increase or decrease the number of agents in the simulation. The slider updates dynamically, and the simulation reflects changes immediately.

### Interaction Rules
Select an interaction rule set from the dropdown menu:
- **Flocking:** Agents exhibit alignment, cohesion, and separation behaviors.
- **Resource Collection:** Agents move toward predefined resource targets.

### Start/Pause Simulation
Click the **Start Simulation** button to begin the simulation. The button toggles to **Pause Simulation** when the simulation is running. Click again to pause the simulation.

---

## Technical Notes

### Technologies Used
- **HTML:** Provides the structure for the application.
- **CSS:** Styles the user interface and ensures responsiveness.
- **JavaScript:** Implements the simulation logic, user interface, and graphics rendering.
- **Canvas 2D:** Powers real-time visualization.
- **Chart.js:** Offers dynamic charting capabilities.

### Key Algorithms
- **Boids Algorithm:** A model for simulating flocking behavior through alignment, cohesion, and separation.
- **Obstacle Avoidance:** Ensures agents avoid collisions with obstacles in the environment.
- **Resource Collection:** Implements logic for agents to locate and collect resources.

### Responsive Design
The user interface automatically adapts to different screen sizes, ensuring usability across devices.

### Dark Mode
The application supports dark mode for users who prefer a low-light interface, aligning with system settings.

---

## Safety Statement
This project runs entirely in the user's browser and does not make external network requests or store user data. It is completely safe to use.

---

## Verification Criteria
To ensure the simulator works as intended, the following checks can be performed:

1. **Canvas Initialization:** The canvas should render agents immediately upon loading.
2. **Interactive Controls:** Verify that sliders, dropdowns, and buttons respond correctly and update the simulation parameters.
3. **Real-Time Metrics:** Charts should display dynamic updates based on the simulation state.
4. **Behavior Accuracy:** Agents should exhibit behaviors like flocking and obstacle avoidance as expected.
5. **Pause/Resume:** The simulation should pause and resume seamlessly without errors.

---

## License
This project is released under the MIT license. Feel free to use and modify it for personal or educational purposes.

---

## Credits
- **Algorithm Design:** Inspired by Craig Reynolds' Boids model for flocking behavior.
- **Charting:** Utilizes the Chart.js library.
- **UI Design:** Developed with accessibility and responsiveness in mind.

---

## Support
If you encounter issues or have suggestions, feel free to reach out via the project's GitHub repository.