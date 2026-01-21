let allEarthquakes = [];

// Fetch data when page loads
fetch("https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&limit=50")
  .then(response => response.json())
  .then(data => {
    allEarthquakes = data.features;
    renderTable(allEarthquakes);
  })
  .catch(error => console.error("Error:", error));

// Render table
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

// Apply filters
function applyFilter() {
  const minMag = parseFloat(document.getElementById("minMag").value) || 0;
  const location = document.getElementById("locationSelect").value;

  let filtered = allEarthquakes.filter(eq => {
    // Filter by magnitude
    if (!eq.properties.mag || eq.properties.mag < minMag) return false;
    
    // Filter by location
    if (location !== "all") {
      const place = eq.properties.place || "";
      if (!place.includes(location)) return false;
    }
    
    return true;
  });

  renderTable(filtered);
}

// Wire up events
document.getElementById("minMag").addEventListener("input", applyFilter);
document.getElementById("locationSelect").addEventListener("change", applyFilter);
