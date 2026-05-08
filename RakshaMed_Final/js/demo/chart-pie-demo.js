// Set new default font family and font color to mimic Bootstrap's default styling
Chart.defaults.global.defaultFontFamily = 'Nunito', '-apple-system,system-ui,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif';
Chart.defaults.global.defaultFontColor = '#858796';

// Initialize the chart with dummy values
const ctx = document.getElementById("medPieChart");
const medPieChart = new Chart(ctx, {
  type: 'doughnut',
  data: {
    labels: ["Taken", "Missed", "Upcoming"],
    datasets: [{
      data: [0, 0, 0],
      backgroundColor: ['#1cc88a', '#e74a3b', '#f6c23e'],
      hoverBackgroundColor: ['#17a673', '#be2617', '#f4b619'],
      hoverBorderColor: "rgba(234, 236, 244, 1)",
    }],
  },
  options: {
    maintainAspectRatio: false,
    tooltips: {
      backgroundColor: "rgb(255,255,255)",
      bodyFontColor: "#858796",
      borderColor: '#dddfeb',
      borderWidth: 1,
      xPadding: 15,
      yPadding: 15,
      displayColors: true,
      caretPadding: 10,
    },
    legend: {
      display: true
    },
    cutoutPercentage: 80,
  },
});

// Function to update chart data based on localStorage
function updateMedicationChart() {
  const meds = JSON.parse(localStorage.getItem("medications")) || [];

  let taken = 0, missed = 0, upcoming = 0;
  meds.forEach(med => {
    if (med.status === "Taken") taken++;
    else if (med.status === "Missed") missed++;
    else upcoming++;
  });

  medPieChart.data.datasets[0].data = [taken, missed, upcoming];
  medPieChart.update();
}

// Call once on page load
updateMedicationChart();

// Function to update status and refresh chart
function changeMedicationStatus(name, newStatus) {
  let meds = JSON.parse(localStorage.getItem("medications")) || [];
  let med = meds.find(m => m.name === name);
  if (med) {
    med.status = newStatus;
  }
  localStorage.setItem("medications", JSON.stringify(meds));
  updateMedicationChart();
}
