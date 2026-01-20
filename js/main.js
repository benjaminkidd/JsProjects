let allEarthquakes = [];

// Fetch data when page loads
fetch("https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&limit=50")
  .then(response => response.json())
  .then(data => {
    console.log("Raw JSON data:", data);
    allEarthquakes = data.features;
    renderTable(allEarthquakes);
  })
  .catch(error => {
    console.error("Error fetching data:", error);
  });

// Render earthquake data into table
function renderTable(earthquakes) {
  const tableBody = document.getElementById("tableBody");
  tableBody.innerHTML = "";

  earthquakes.forEach(eq => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${eq.properties.place}</td>
      <td>${eq.properties.mag}</td>
      <td>${new Date(eq.properties.time).toLocaleString()}</td>
    `;

    tableBody.appendChild(row);
  });
}

// Apply magnitude filter
function applyFilter() {
  const minMag = parseFloat(document.getElementById("minMag").value);

  const filtered = allEarthquakes.filter(eq =>
    eq.properties.mag >= minMag
  );

  renderTable(filtered);
}

// Wire up button click AFTER DOM is loaded
document.getElementById("filterBtn").addEventListener("click", applyFilter);
