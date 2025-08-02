const stats = [
  {
    title: "Revenue Growth",
    value: "+35.8%",
    color: "#10b981",
    icon: "https://cdn-icons-png.flaticon.com/512/1170/1170576.png"
  },
  {
    title: "Completed Projects",
    value: "245",
    color: "#3b82f6",
    icon: "https://cdn-icons-png.flaticon.com/512/1995/1995726.png"
  },
  {
    title: "Customer Retention",
    value: "89%",
    color: "#f59e0b",
    icon: "https://cdn-icons-png.flaticon.com/512/5610/5610944.png"
  },
  {
    title: "Game XP Earned",
    value: "120,000",
    color: "#8b5cf6",
    icon: "https://cdn-icons-png.flaticon.com/512/4436/4436481.png"
  },
  {
    title: "Active Players",
    value: "2.3M",
    color: "#ec4899",
    icon: "https://cdn-icons-png.flaticon.com/512/747/747376.png"
  },
  {
    title: "Time Saved",
    value: "6,730 hrs",
    color: "#14b8a6",
    icon: "https://cdn-icons-png.flaticon.com/512/2089/2089796.png"
  }
];

// Render Cards
const cardContainer = document.getElementById('cards-container');
stats.forEach(stat => {
  const card = document.createElement('div');
  card.className = 'stat-card';
  card.innerHTML = `
    <img src="${stat.icon}" alt="${stat.title}" />
    <div>
      <h3>${stat.title}</h3>
      <p style="color:${stat.color}">${stat.value}</p>
    </div>
  `;
  cardContainer.appendChild(card);
});

// Chart
const ctx = document.getElementById('statsChart').getContext('2d');
const statsChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: stats.map(s => s.title),
    datasets: [{
      label: 'Stat Value',
      data: stats.map(s => parseFloat(s.value.replace(/[^\d.]/g, ''))),
      backgroundColor: 'rgba(59,130,246,0.2)',
      borderColor: 'rgba(59,130,246,1)',
      borderWidth: 2,
      pointBackgroundColor: '#3b82f6',
      tension: 0.3,
      fill: true,
    }]
  },
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: false
      }
    },
    plugins: {
      legend: {
        display: false
      }
    }
  }
});
