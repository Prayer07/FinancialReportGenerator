let selectedType = "P&L"; // default

// Handle report type toggle
document.querySelectorAll(".toggle").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".toggle").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedType = btn.dataset.type;
  });
});

// Handle Generate button click
document.getElementById("generateBtn").addEventListener("click", () => {
  const year = document.getElementById("reportYear").value.trim();
  const client = document.getElementById("clientName").value.trim();

  const payload = prepareAgentRequest(selectedType, year, client);

  if (payload) {
    // BONUS FEATURE: Show summary preview before sending
    const summary = document.getElementById("summary");
    summary.innerHTML = `
      ✅ Ready to generate:<br>
      <strong>${payload.reportType}</strong> report for <strong>${payload.clientName}</strong> (${payload.year})
    `;
    summary.classList.remove("hidden");
  }
});

// Core logic function for Part 2
function prepareAgentRequest(reportType, year, clientName) {
  if (!reportType || !year || !clientName) {
    alert("Please fill out all fields before generating the report.");
    return null;
  }

  const data = {
    reportType,
    year,
    clientName
  };

  console.log("Prepared JSON payload:", data);
  return data;
}