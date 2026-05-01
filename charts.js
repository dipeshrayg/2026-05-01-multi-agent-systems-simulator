class ChartsManager {
  constructor() {
    this.chart = null;
  }

  // Initialize the Chart.js instance
  initializeCharts() {
    const ctx = document.getElementById('metrics-chart').getContext('2d');

    this.chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: [],
        datasets: [
          {
            label: 'Average Speed',
            data: [],
            borderColor: '#3498db',
            backgroundColor: 'rgba(52, 152, 219, 0.2)',
            fill: true,
            tension: 0.3,
          },
          {
            label: 'Clustering Level',
            data: [],
            borderColor: '#e74c3c',
            backgroundColor: 'rgba(231, 76, 60, 0.2)',
            fill: true,
            tension: 0.3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            title: {
              display: true,
              text: 'Time (seconds)'
            }
          },
          y: {
            title: {
              display: true,
              text: 'Metrics'
            },
            min: 0
          }
        },
        plugins: {
          legend: {
            position: 'top',
          },
          tooltip: {
            mode: 'index',
            intersect: false,
          }
        }
      }
    });
  }

  // Update the chart dynamically with new data from the simulation
  updateCharts(metrics) {
    if (!this.chart) {
      console.error('Chart is not initialized. Call initializeCharts() first.');
      return;
    }

    const { averageSpeed, clusteringLevel = 0, time = this.chart.data.labels.length } = metrics;

    // Update labels (time axis)
    this.chart.data.labels.push(time);

    // Update datasets
    const speedDataset = this.chart.data.datasets[0];
    const clusteringDataset = this.chart.data.datasets[1];

    speedDataset.data.push(averageSpeed);
    clusteringDataset.data.push(clusteringLevel);

    // Remove old data to limit chart size (e.g., max 100 data points)
    const maxDataPoints = 100;
    if (this.chart.data.labels.length > maxDataPoints) {
      this.chart.data.labels.shift();
      speedDataset.data.shift();
      clusteringDataset.data.shift();
    }

    // Update the chart
    this.chart.update();
  }
}

// Export the ChartsManager class
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ChartsManager;
}