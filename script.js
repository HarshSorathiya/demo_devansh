const features = [{"id": 1, "priority": "Priority -1", "category": "GPS & Tracking", "feature": "Real-time Location Tracking (GPS)", "standard": "ISO 11783, ISOBUS", "competition": "Available", "canBased": "", "harvester": "", "can": false}, {"id": 2, "priority": "Priority -1", "category": "GPS & Tracking", "feature": "Geofencing with Notifications", "standard": "ISO 11783", "competition": "Available", "canBased": "", "harvester": "", "can": false}, {"id": 3, "priority": "Priority -1", "category": "GPS & Tracking", "feature": "Last Known Location Before Shutdown", "standard": "", "competition": "Available", "canBased": "", "harvester": "", "can": false}, {"id": 4, "priority": "Priority -1", "category": "GPS & Tracking", "feature": "Route Replay & History", "standard": "ISO 11783", "competition": "Available", "canBased": "", "harvester": "", "can": false}, {"id": 5, "priority": "Priority -3", "category": "Auto Steering ", "feature": "Automated Guidance Systems", "standard": "ISO 11783", "competition": "Available", "canBased": "", "harvester": "", "can": false}, {"id": 6, "priority": "Priority -1", "category": "Engine Monitoring", "feature": "Engine Speed (RPM) Monitoring", "standard": "SAE J1939, ISO 11783", "competition": "Available", "canBased": "CAN", "harvester": "CAN", "can": true}, {"id": 7, "priority": "Priority -1", "category": "Engine Monitoring", "feature": "Air Filter Condition Monitoring/ Choaking alerts ", "standard": "SAE J1939, ISO 11783", "competition": "Available", "canBased": "CAN", "harvester": "CAN", "can": true}, {"id": 8, "priority": "Priority -1", "category": "Engine Monitoring", "feature": "Engine Oil Pressure", "standard": "SAE J1939, ISO 11783", "competition": "Available", "canBased": "CAN", "harvester": "CAN", "can": true}, {"id": 9, "priority": "Priority -1", "category": "Engine Monitoring", "feature": "Coolant Temperature Monitoring", "standard": "SAE J1939, ISO 11783", "competition": "Available", "canBased": "CAN", "harvester": "CAN", "can": true}, {"id": 10, "priority": "Priority -1", "category": "Engine Monitoring", "feature": "Engine Start/Stop Status", "standard": "SAE J1939, ISO 11783", "competition": "Available", "canBased": "CAN", "harvester": "CAN", "can": true}, {"id": 11, "priority": "Priority -1", "category": "Engine Monitoring", "feature": "Remote Diagnostics & Fault Codes", "standard": "ISO 11783-12", "competition": "Available", "canBased": "CAN", "harvester": "CAN", "can": true}, {"id": 12, "priority": "Priority -1", "category": "Hydraulic Systems", "feature": "Hydraulic Oil Level Monitoring", "standard": "SAE J1939, ISO 11783", "competition": "Available", "canBased": "CAN", "harvester": "", "can": true}, {"id": 13, "priority": "Priority -1", "category": "Hydraulic Systems", "feature": "Hydraulic Oil Temperature", "standard": "SAE J1939, ISO 11783", "competition": "Available", "canBased": "CAN", "harvester": "", "can": true}, {"id": 14, "priority": "Priority -1", "category": "Hydraulic Systems", "feature": "Hydraulic Pressure Monitoring", "standard": "SAE J1939, ISO 11783", "competition": "Available", "canBased": "CAN", "harvester": "", "can": true}, {"id": 15, "priority": "Priority -1", "category": "Fuel Management", "feature": "Fuel Level in Percentage", "standard": "SAE J1939, ISO 11783", "competition": "Available", "canBased": "CAN", "harvester": "CAN", "can": true}, {"id": 16, "priority": "Priority -1", "category": "Fuel Management", "feature": "Low Fuel Level Alert", "standard": "SAE J1939, ISO 11783", "competition": "Available", "canBased": "CAN", "harvester": "CAN", "can": true}, {"id": 17, "priority": "Priority -1", "category": "Fuel Management", "feature": "Water in Fuel Detection", "standard": "SAE J1939, ISO 11783", "competition": "Available", "canBased": "CAN", "harvester": "CAN", "can": true}, {"id": 18, "priority": "Priority -2", "category": "Fuel Management", "feature": "Fuel Consumption Analytics", "standard": "ISO 11783-13", "competition": "Available", "canBased": "CAN", "harvester": "CAN", "can": true}, {"id": 19, "priority": "Priority -2", "category": "Emissions Control", "feature": "DEF (Diesel Exhaust Fluid) Level", "standard": "SAE J1939, ISO 11783", "competition": "Available", "canBased": "CAN", "harvester": "CAN", "can": true}, {"id": 20, "priority": "Priority -1", "category": "Emissions Control", "feature": "Exhaust Temperature Monitoring", "standard": "SAE J1939", "competition": "Available", "canBased": "CAN", "harvester": "CAN", "can": true}, {"id": 21, "priority": "Priority -1", "category": "Battery & Electrical", "feature": "Battery Voltage Monitoring", "standard": "SAE J1939, ISO 11783", "competition": "Available", "canBased": "CAN", "harvester": "CAN", "can": true}, {"id": 22, "priority": "Priority -1", "category": "Battery & Electrical", "feature": "Battery Charging Status", "standard": "SAE J1939", "competition": "Available", "canBased": "CAN", "harvester": "CAN", "can": true}, {"id": 23, "priority": "Priority -1", "category": "Harvester-Specific", "feature": "Elevator/Lift Hours Tracking", "standard": "ISO 11783-7", "competition": "Available", "canBased": "CAN", "harvester": "", "can": true}, {"id": 24, "priority": "Priority -1", "category": "Harvester-Specific", "feature": "Extractor Hours Tracking", "standard": "ISO 11783-7", "competition": "Available", "canBased": "CAN", "harvester": "", "can": true}, {"id": 25, "priority": "Priority -1", "category": "Harvester-Specific", "feature": "Chopper/Cutter Pressure Monitoring", "standard": "ISO 11783-7", "competition": "Available", "canBased": "CAN", "harvester": "", "can": true}, {"id": 26, "priority": "Priority -1", "category": "Harvester-Specific", "feature": "Base Cutter Pressure", "standard": "ISO 11783-7", "competition": "Available", "canBased": "CAN", "harvester": "", "can": true}, {"id": 27, "priority": "Priority -2", "category": "Harvester-Specific", "feature": "Crop Divider Operations", "standard": "ISO 11783-7", "competition": "Not Known", "canBased": "CAN", "harvester": "", "can": true}, {"id": 28, "priority": "Priority -3", "category": "Harvester-Specific", "feature": "Billet Length Adjustment Status", "standard": "ISO 11783-7", "competition": "Not Known", "canBased": "-", "harvester": "", "can": true}, {"id": 29, "priority": "Priority -3", "category": "Precision", "feature": "Yield Mapping & Documentation", "standard": "ISO 11783-13", "competition": "Not Known", "canBased": "-", "harvester": "", "can": true}, {"id": 30, "priority": "Priority -1", "category": "Fleet Management", "feature": "Fleet Management Dashboard", "standard": "ISO 11783-10", "competition": "Available", "canBased": "", "harvester": "", "can": false}, {"id": 31, "priority": "Priority -2", "category": "Fleet Management", "feature": "Asset Tracking & Assignment", "standard": "ISO 11783-10", "competition": "Available", "canBased": "", "harvester": "", "can": false}, {"id": 32, "priority": "Priority -1", "category": "Fleet Management", "feature": "Maintenance Scheduling & Alerts", "standard": "ISO 11783-12", "competition": "Available", "canBased": "", "harvester": "", "can": false}, {"id": 33, "priority": "Priority -1", "category": "Fleet Management", "feature": "Machine Utilization Reports", "standard": "ISO 11783-13", "competition": "Not Known", "canBased": "", "harvester": "", "can": false}, {"id": 34, "priority": "Priority -1", "category": "Travel & Motion", "feature": "Travel Speed Monitoring", "standard": "SAE J1939, ISO 11783", "competition": "Available", "canBased": "", "harvester": "", "can": false}, {"id": 35, "priority": "Priority -1", "category": "Travel & Motion", "feature": "Operating Mode Detection", "standard": "ISO 11783-7", "competition": "CAN", "canBased": "", "harvester": "", "can": false}, {"id": 36, "priority": "NA", "category": "Travel & Motion", "feature": "Ignition Status Tracking", "standard": "SAE J1939", "competition": "Available", "canBased": "", "harvester": "", "can": false}, {"id": 37, "priority": "Priority -1", "category": "Operational Data", "feature": "Total Operating Hours-Harvesting Hours", "standard": "ISO 11783-13", "competition": "Available", "canBased": "CAN", "harvester": "Platform", "can": true}, {"id": 38, "priority": "Priority -1", "category": "Operational Data", "feature": "Idle Time Tracking", "standard": "ISO 11783-13", "competition": "Available", "canBased": "CAN", "harvester": "Platform", "can": true}, {"id": 39, "priority": "Priority -2", "category": "Precision", "feature": "Productivity Analytics (Sq. Meter / Acre / Hectare/Ton) ", "standard": "ISO 11783-13", "competition": "Available", "canBased": "", "harvester": "Platform", "can": true}, {"id": 40, "priority": "Priority -1", "category": "Connectivity", "feature": "SIM Card/eSIM Included", "standard": "Global Standard", "competition": "Available", "canBased": "", "harvester": "", "can": false}, {"id": 41, "priority": "Priority -1", "category": "Connectivity", "feature": "5G/4G/LTE Connectivity", "standard": "Global Standard", "competition": "Available", "canBased": "", "harvester": "", "can": false}, {"id": 42, "priority": "Priority -1", "category": "Connectivity", "feature": "ISOBUS Compatibility- Enfielder Weight Information", "standard": "ISO 11783", "competition": "Not Known", "canBased": "CAN", "harvester": "", "can": true}, {"id": 43, "priority": "Priority -1", "category": "Connectivity", "feature": "Multi-SIM Interoperability", "standard": "ISO 11783", "competition": "Not Known", "canBased": "", "harvester": "", "can": false}, {"id": 44, "priority": "Priority -1", "category": "User Interface", "feature": "Multi-Language Support English & (Regional - Hindi, Marathi, Tamil, Kannada, Telugu, Punjabi)  ", "standard": "ISO 11783-13", "competition": "Available", "canBased": "", "harvester": "Platform", "can": true}, {"id": 45, "priority": "Priority -1", "category": "User Interface", "feature": "Mobile App Integration", "standard": "ISO 11783", "competition": "Available", "canBased": "", "harvester": "", "can": false}, {"id": 46, "priority": "Priority -1", "category": "User Interface", "feature": "Cloud-Based Dashboard", "standard": "ISO 11783", "competition": "Available", "canBased": "", "harvester": "", "can": false}, {"id": 47, "priority": "Priority -1", "category": "Data Management", "feature": "Data Export Capabilities (pdf/Excel)", "standard": "ISO 11783-13", "competition": "Not Known", "canBased": "", "harvester": "", "can": false}, {"id": 48, "priority": "Priority -1", "category": "Data Management", "feature": "Historical Data - Past 180 days", "standard": "ISO 11783-13", "competition": "Available", "canBased": "", "harvester": "", "can": false}, {"id": 49, "priority": "Priority -1", "category": "Data Management", "feature": "Real-time Data Synchronization", "standard": "ISO 11783", "competition": "Available", "canBased": "", "harvester": "", "can": false}, {"id": 50, "priority": "Priority -1", "category": "Predictive Maintenance", "feature": "Predictive Maintenance Algorithms-Alerts", "standard": "ISO 11783-12", "competition": "Available", "canBased": "", "harvester": "", "can": false}, {"id": 51, "priority": "Priority -2", "category": "Predictive Maintenance", "feature": "Advance Warning for Component Failure", "standard": "ISO 11783-12", "competition": "Not Known", "canBased": "", "harvester": "", "can": false}, {"id": 52, "priority": "Priority -1", "category": "Security & Compliance", "feature": "Data Encryption (End-to-End)", "standard": "ISO 24882", "competition": "Not Known", "canBased": "", "harvester": "", "can": false}, {"id": 53, "priority": "Priority -1", "category": "Security & Compliance", "feature": "Cybersecurity Compliance", "standard": "ISO 24882", "competition": "Not Known", "canBased": "", "harvester": "", "can": false}, {"id": 54, "priority": "Priority -1", "category": "Security & Compliance", "feature": "Compliance with Local Regulations", "standard": "Various", "competition": "Not Known", "canBased": "", "harvester": "", "can": false}, {"id": 55, "priority": "Priority -1", "category": "Software Updates", "feature": "Over-the-Air (OTA) Updates", "standard": "ISO 11783", "competition": "Not Known", "canBased": "", "harvester": "", "can": false}, {"id": 56, "priority": "Priority -1", "category": "Protection", "feature": "Tampering Detection", "standard": "", "competition": "Available", "canBased": "", "harvester": "", "can": false}, {"id": 57, "priority": "Priority -1", "category": "Other", "feature": "VIN / Serial Number Mapping in System", "standard": "", "competition": "Available", "canBased": "", "harvester": "", "can": false}];

const categoryFilter = document.querySelector("#categoryFilter");
const featureSearch = document.querySelector("#featureSearch");
const featureTable = document.querySelector("#featureTable");
const tableCount = document.querySelector("#tableCount");
const globalSearch = document.querySelector("#globalSearch");

const categories = [...new Set(features.map((feature) => feature.category))].sort();
categories.forEach((category) => {
  const option = document.createElement("option");
  option.value = category;
  option.textContent = category;
  categoryFilter.appendChild(option);
});

function priorityClass(priority) {
  if (priority.includes("3")) return "p3";
  if (priority.includes("2")) return "p2";
  return "";
}

function priorityLabel(priority) {
  if (priority === "NA") return "N/A";
  const match = priority.match(/(\d+)/);
  return match ? `P${match[1]}` : priority;
}

function renderFeatures() {
  const query = featureSearch.value.trim().toLowerCase();
  const globalQuery = globalSearch.value.trim().toLowerCase();
  const combinedQuery = query || globalQuery;
  const category = categoryFilter.value;
  const filtered = features.filter((feature) => {
    const matchesCategory = category === "all" || feature.category === category;
    const matchesQuery = !combinedQuery || [
      feature.feature,
      feature.category,
      feature.standard,
      feature.competition,
      feature.priority
    ].some((value) => String(value).toLowerCase().includes(combinedQuery));
    return matchesCategory && matchesQuery;
  });

  featureTable.innerHTML = filtered.map((feature) => `
    <tr>
      <td>${feature.feature}</td>
      <td><span class="category-tag">${feature.category}</span></td>
      <td><span class="priority ${priorityClass(feature.priority)}">${priorityLabel(feature.priority)}</span></td>
      <td>${feature.standard || "—"}</td>
      <td><span class="competition ${feature.competition === "Not Known" ? "unknown" : ""}"><i></i>${feature.competition}</span></td>
      <td><span class="availability ${feature.can ? "" : "no"}"><i></i>${feature.can ? "CAN" : "Platform"}</span></td>
    </tr>
  `).join("");

  tableCount.textContent = `Showing ${filtered.length} of ${features.length} features`;
}

featureSearch.addEventListener("input", renderFeatures);
categoryFilter.addEventListener("change", renderFeatures);
globalSearch.addEventListener("input", renderFeatures);

const featureExportFields = [
  ["Sr. No", "id"],
  ["Priority", "priority"],
  ["Category", "category"],
  ["Feature", "feature"],
  ["International Standard", "standard"],
  ["Competition Status", "competition"],
  ["CAN Based", "canBased"],
  ["Harvester", "harvester"]
];

function getFeatureExportRows() {
  return features.map((feature) => Object.fromEntries(
    featureExportFields.map(([label, key]) => [label, feature[key] || ""])
  ));
}

function getReportSummaryRows() {
  const active = notifications.filter((notification) => !notification.resolved);
  return [
    { Metric: "Area harvested this month", Value: 482, Unit: "ha" },
    { Metric: "Total operating hours", Value: 1284, Unit: "hrs" },
    { Metric: "Average travel speed", Value: 5.8, Unit: "km/h" },
    { Metric: "Open alerts", Value: active.filter((notification) => notification.type === "active").length, Unit: "alerts" }
  ];
}

function getReportAlertRows() {
  return notifications.filter((notification) => !notification.resolved).map((notification) => ({
    Alert: notification.title,
    Machine: notification.machine,
    Details: notification.detail,
    Status: notification.type === "scheduled" ? "Scheduled" : "Active",
    Reported: notification.time
  }));
}

function getReportExportRows() {
  return [
    ...getReportSummaryRows(),
    ...getReportAlertRows().map((notification) => ({
      Metric: `${notification.Alert} (${notification.Machine})`,
      Value: notification.Details,
      Unit: notification.Status.toLowerCase()
    }))
  ];
}

function downloadCsv(filename, rows) {
  const headers = Object.keys(rows[0] || {});
  const csv = [headers, ...rows.map((row) => headers.map((header) => row[header] ?? ""))]
    .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","))
    .join("\r\n");
  downloadBlob(new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" }), filename);
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportExcel(scope) {
  if (!window.XLSX) return { error: "Excel export is unavailable. Check your internet connection and reload." };
  const workbook = XLSX.utils.book_new();
  if (scope === "features") {
    XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(getFeatureExportRows()), "Harvester Features");
    XLSX.writeFile(workbook, "sugarcane_harvester_features.xlsx");
    return { filename: "sugarcane_harvester_features.xlsx" };
  }

  XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(getReportSummaryRows()), "Summary");
  XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(getReportAlertRows()), "Alerts");
  XLSX.writeFile(workbook, "harvester_operations_report.xlsx");
  return { filename: "harvester_operations_report.xlsx" };
}

function exportPdf(scope) {
  if (!window.jspdf || !window.jspdf.jsPDF) {
    return { error: "PDF export is unavailable. Check your internet connection and reload." };
  }

  const PdfDocument = window.jspdf.jsPDF;
  const pdf = new PdfDocument({ orientation: "landscape", unit: "mm", format: "a4" });
  const title = scope === "features" ? "Sugarcane Harvester Features" : "Harvester Operations Report";
  const pageWidth = pdf.internal.pageSize.getWidth();
  let y = 16;

  function addHeading() {
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(15);
    pdf.text(title, 14, y);
    y += 7;
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8);
    pdf.text(`ShaktiNex • Generated ${new Date().toLocaleString()}`, 14, y);
    y += 9;
  }

  function ensureSpace(height) {
    if (y + height > 195) {
      pdf.addPage();
      y = 16;
      addHeading();
    }
  }

  addHeading();
  if (scope === "features") {
    pdf.setFontSize(8);
    features.forEach((feature) => {
      ensureSpace(13);
      pdf.setFont("helvetica", "bold");
      pdf.text(`${feature.id}. ${feature.feature}`, 14, y, { maxWidth: pageWidth - 28 });
      y += 4;
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(7);
      pdf.text(`Category: ${feature.category}   •   Priority: ${feature.priority}   •   Standard: ${feature.standard || "—"}`, 14, y, { maxWidth: pageWidth - 28 });
      y += 4;
      pdf.text(`Competition: ${feature.competition}   •   CAN based: ${feature.canBased || "—"}   •   Harvester: ${feature.harvester || "—"}`, 14, y, { maxWidth: pageWidth - 28 });
      y += 6;
      pdf.setFontSize(8);
    });
  } else {
    pdf.setFontSize(10);
    [
      "Area harvested this month: 482 ha",
      "Total operating hours: 1,284 hrs",
      "Average travel speed: 5.8 km/h",
      `Current active alerts: ${notifications.filter((notification) => notification.type === "active" && !notification.resolved).length}`
    ].forEach((line) => {
      pdf.text(line, 14, y);
      y += 7;
    });
    y += 4;
    pdf.setFont("helvetica", "bold");
    pdf.text("Alerts and scheduled maintenance", 14, y);
    y += 7;
    pdf.setFont("helvetica", "normal");
    notifications.filter((notification) => !notification.resolved).forEach((notification) => {
      ensureSpace(8);
      pdf.text(`${notification.machine} • ${notification.title}: ${notification.detail} (${notification.type})`, 14, y, { maxWidth: pageWidth - 28 });
      y += 7;
    });
  }

  const filename = scope === "features" ? "sugarcane_harvester_features.pdf" : "harvester_operations_report.pdf";
  pdf.save(filename);
  return { filename };
}

function exportData(scope, format) {
  if (format === "excel") return exportExcel(scope);
  if (format === "pdf") return exportPdf(scope);
  const filename = scope === "features" ? "sugarcane_harvester_features.csv" : "harvester_operations_report.csv";
  downloadCsv(filename, scope === "features" ? getFeatureExportRows() : getReportExportRows());
  return { filename };
}

document.addEventListener("click", (event) => {
  const toggle = event.target.closest("[data-export-toggle]");
  if (toggle) {
    const options = toggle.parentElement.querySelector("[data-export-options]");
    const shouldOpen = options.hidden;
    document.querySelectorAll("[data-export-options]").forEach((menu) => { menu.hidden = true; });
    document.querySelectorAll("[data-export-toggle]").forEach((button) => button.setAttribute("aria-expanded", "false"));
    options.hidden = !shouldOpen;
    toggle.setAttribute("aria-expanded", String(shouldOpen));
    return;
  }

  const option = event.target.closest("[data-export-format]");
  if (option) {
    const menu = option.closest("[data-export-menu]");
    const result = exportData(menu.dataset.exportMenu, option.dataset.exportFormat);
    menu.querySelector("[data-export-feedback]").textContent =
      result.error || `Downloaded ${result.filename}`;
    return;
  }

  if (!event.target.closest("[data-export-menu]")) {
    document.querySelectorAll("[data-export-options]").forEach((menu) => { menu.hidden = true; });
    document.querySelectorAll("[data-export-toggle]").forEach((button) => button.setAttribute("aria-expanded", "false"));
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelectorAll("[data-export-options]").forEach((menu) => { menu.hidden = true; });
    document.querySelectorAll("[data-export-toggle]").forEach((button) => button.setAttribute("aria-expanded", "false"));
  }
});

const chartData = {
  week: {
    total: "148.4 <small>ha</small>",
    delta: "↑ 12.6% vs last week",
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    values: [58, 72, 63, 84, 76, 91, 67]
  },
  month: {
    total: "482.0 <small>ha</small>",
    delta: "↑ 8.4% vs last month",
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    values: [68, 76, 82, 91]
  }
};

function renderChart(period) {
  const data = chartData[period];
  document.querySelector("#chartTotal").innerHTML = data.total;
  document.querySelector("#chartDelta").textContent = data.delta;
  const chart = document.querySelector("#barChart");
  chart.innerHTML = data.values.map((value, index) => `
    <div class="bar-column">
      <i style="height:${value}%" data-value="${value}%"></i>
      <span>${data.labels[index]}</span>
    </div>
  `).join("");
}

document.querySelector("#periodSelect").addEventListener("change", (event) => renderChart(event.target.value));

function renderReportChart(period) {
  const data = chartData[period];
  document.querySelector("#reportChartTotal").innerHTML = data.total;
  document.querySelector("#reportChartDelta").textContent = data.delta;
  document.querySelector("#reportBarChart").innerHTML = data.values.map((value, index) => `
    <div class="bar-column">
      <i style="height:${value}%" data-value="${value}%"></i>
      <span>${data.labels[index]}</span>
    </div>
  `).join("");
}

document.querySelector("#reportPeriodSelect").addEventListener("change", (event) => renderReportChart(event.target.value));
let machineMap = null;
let machineAddressLookup = null;

function getMachineAddress(location) {
  if (!machineAddressLookup) {
    const [latitude, longitude] = location;
    const query = new URLSearchParams({
      format: "jsonv2",
      lat: String(latitude),
      lon: String(longitude),
      addressdetails: "1",
      zoom: "18"
    });
    machineAddressLookup = fetch(`https://nominatim.openstreetmap.org/reverse?${query}`, {
      headers: { Accept: "application/json" }
    }).then(async (response) => {
      if (!response.ok) throw new Error(`Address lookup failed with HTTP ${response.status}.`);
      const result = await response.json();
      if (!result.display_name) throw new Error("No street address is available for this location.");
      return result.display_name;
    });
  }
  return machineAddressLookup;
}

function initializeMachineMap() {
  const mapLoading = document.querySelector("#mapLoading");
  if (!machineMap) {
    if (!window.L) {
      mapLoading.textContent = "Map unavailable. Check your internet connection.";
      return;
    }

    const location = [16.8524, 74.5815];
    machineMap = L.map("machineMap", { scrollWheelZoom: true }).setView(location, 14);
    const streetTiles = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    });
    const satelliteTiles = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      {
        maxZoom: 19,
        attribution: 'Tiles &copy; <a href="https://goto.arcgisonline.com/maps/World_Imagery">Esri</a>, Vantor, Earthstar Geographics, and the GIS User Community'
      }
    ).addTo(machineMap);
    const satelliteLabels = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
      {
        maxZoom: 19,
        attribution: 'Place labels &amp; boundaries &copy; <a href="https://goto.arcgisonline.com/maps/Reference/World_Boundaries_and_Places">Esri</a>, HERE, Garmin, OpenStreetMap contributors, and the GIS user community'
      }
    );
    const satelliteRoads = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}",
      {
        maxZoom: 19,
        attribution: 'Transportation data &copy; Esri, HERE, Garmin, OpenStreetMap contributors'
      }
    );
    satelliteRoads.addTo(machineMap);
    satelliteLabels.addTo(machineMap);
    L.control.layers(
      { "Hybrid (satellite + roads)": satelliteTiles, "Street map": streetTiles },
      null,
      { collapsed: false, position: "topright" }
    ).addTo(machineMap);
    machineMap.on("baselayerchange", (event) => {
      if (event.layer === satelliteTiles) {
        satelliteRoads.addTo(machineMap);
        satelliteLabels.addTo(machineMap);
      } else {
        satelliteRoads.removeFrom(machineMap);
        satelliteLabels.removeFrom(machineMap);
      }
    });
    const mapContainer = machineMap.getContainer();
    const fullscreenControl = L.control({ position: "bottomright" });
    fullscreenControl.onAdd = () => {
      const button = L.DomUtil.create("button", "leaflet-bar map-fullscreen-control");
      button.type = "button";
      button.setAttribute("aria-label", "View map fullscreen");
      button.title = "View map fullscreen";

      const enterIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M4 4l6 6M20 9V4h-5m5 0-6 6M4 15v5h5m-5 0 6-6m10 1v5h-5m5 0-6-6"/></svg>';
      const exitIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4m0-5 5 5m6-5v5h5m0-5-5 5M9 20v-5H4m0 5 5-5m6 5v-5h5m0 5-5-5"/></svg>';

      const updateFullscreenButton = () => {
        const isFullscreen = document.fullscreenElement === mapContainer;
        button.setAttribute("aria-label", isFullscreen ? "Exit map fullscreen" : "View map fullscreen");
        button.title = isFullscreen ? "Exit map fullscreen" : "View map fullscreen";
        button.innerHTML = isFullscreen ? exitIcon : enterIcon;
        window.requestAnimationFrame(() => machineMap.invalidateSize());
      };

      button.addEventListener("click", async () => {
        try {
          if (document.fullscreenElement === mapContainer) {
            await document.exitFullscreen();
          } else if (mapContainer.requestFullscreen) {
            await mapContainer.requestFullscreen();
          } else {
            throw new Error("Fullscreen is not supported by this browser.");
          }
        } catch (error) {
          mapLoading.hidden = false;
          mapLoading.textContent = error.message || "Could not open the map fullscreen.";
        }
      });
      L.DomEvent.disableClickPropagation(button);
      L.DomEvent.disableScrollPropagation(button);
      document.addEventListener("fullscreenchange", updateFullscreenButton);
      machineMap.on("unload", () => document.removeEventListener("fullscreenchange", updateFullscreenButton));
      updateFullscreenButton();
      return button;
    };
    fullscreenControl.addTo(machineMap);
    const icon = L.divIcon({
      className: "",
      html: '<span class="harvester-map-marker">H</span>',
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    });

    const popupContent = document.createElement("div");
    const machineName = document.createElement("strong");
    machineName.textContent = "SH-240";
    const machineAddress = document.createElement("div");
    machineAddress.className = "machine-popup-address";
    machineAddress.textContent = "Opening address lookup…";
    const addressAttribution = document.createElement("a");
    addressAttribution.href = "https://www.openstreetmap.org/copyright";
    addressAttribution.target = "_blank";
    addressAttribution.rel = "noopener noreferrer";
    addressAttribution.textContent = "Address data © OpenStreetMap";
    popupContent.append(machineName, machineAddress, addressAttribution);

    const machineMarker = L.marker(location, { icon }).addTo(machineMap).bindPopup(popupContent);
    machineMarker.on("popupopen", async () => {
      if (machineAddress.dataset.loaded) return;
      machineAddress.textContent = "Looking up address…";
      try {
        machineAddress.textContent = await getMachineAddress(location);
        machineAddress.dataset.loaded = "true";
      } catch (error) {
        console.error("Could not look up the harvester address.", error);
        machineAddress.textContent = "Street address unavailable. Reload the page to retry.";
        machineAddress.dataset.loaded = "failed";
      }
    });
    streetTiles.once("tileload", () => { mapLoading.hidden = true; });
    streetTiles.once("tileerror", () => {
      mapLoading.textContent = "Map tiles unavailable. Check your internet connection.";
    });
    satelliteTiles.once("tileload", () => { mapLoading.hidden = true; });
    satelliteTiles.once("tileerror", () => {
      mapLoading.textContent = "Satellite tiles unavailable. Check your internet connection.";
    });
    satelliteLabels.once("tileload", () => { mapLoading.hidden = true; });
    satelliteLabels.once("tileerror", () => {
      mapLoading.textContent = "Satellite place labels unavailable. Check your internet connection.";
    });
    satelliteRoads.once("tileload", () => { mapLoading.hidden = true; });
    satelliteRoads.once("tileerror", () => {
      mapLoading.textContent = "Satellite road overlay unavailable. Check your internet connection.";
    });
  }

  window.requestAnimationFrame(() => machineMap.invalidateSize());
}

document.querySelector("#focusMachineMap").addEventListener("click", () => {
  document.querySelector("#machineMap").scrollIntoView({ behavior: "smooth", block: "center" });
  if (machineMap) machineMap.setView([16.8524, 74.5815], 15);
});

const notifications = [
  {
    id: "air-filter",
    title: "Air filter maintenance",
    machine: "SH-240",
    detail: "82% restriction",
    time: "12m",
    type: "active",
    priority: "Medium",
    style: "warning",
    icon: "!",
    unread: true,
    resolved: false
  },
  {
    id: "hydraulic-temperature",
    title: "Hydraulic temperature",
    machine: "SH-118",
    detail: "Above 85°C",
    time: "38m",
    type: "active",
    priority: "Medium",
    style: "info",
    icon: "↕",
    unread: true,
    resolved: false
  },
  {
    id: "routine-service",
    title: "Routine service",
    machine: "SH-054",
    detail: "Tomorrow at 09:30",
    time: "2h",
    type: "scheduled",
    priority: "Planned",
    style: "success",
    icon: "✓",
    unread: false,
    resolved: false
  }
];

function renderNotifications() {
  const current = notifications.filter((notification) => !notification.resolved);
  const active = current.filter((notification) => notification.type === "active");
  const unreadCount = current.filter((notification) => notification.unread).length;

  document.querySelector("#activeAlertCount").textContent = String(active.length);
  document.querySelector("#maintenanceOpenCount").textContent = String(active.length);
  document.querySelector("#maintenanceItemCount").textContent = `${current.length} ${current.length === 1 ? "item" : "items"}`;
  document.querySelector("#alertsList").innerHTML = current.length
    ? current.map((notification) => `
        <div class="alert-item ${notification.style}">
          <div class="alert-icon" aria-hidden="true">${notification.icon}</div>
          <div><strong>${notification.title}</strong><span>${notification.machine} • ${notification.detail}</span></div>
          <div class="alert-side">
            <time>${notification.time}</time>
            ${notification.type === "active" ? `<button class="resolve-alert" type="button" data-resolve-alert="${notification.id}">Resolve</button>` : ""}
          </div>
        </div>
      `).join("")
    : '<div class="alerts-empty">No active alerts. Your fleet is all caught up.</div>';

  document.querySelector("#maintenanceAlertRows").innerHTML = current.map((notification) => `
    <tr>
      <td>${notification.title}</td>
      <td>${notification.machine}</td>
      <td><span class="priority ${notification.type === "active" ? "p2" : ""}">${notification.priority}</span></td>
      <td>${notification.detail}</td>
      <td>${notification.type === "scheduled" ? "Scheduled" : `${notification.time} ago`}</td>
      <td>
        ${notification.type === "active"
          ? `<button class="table-action" type="button" data-resolve-alert="${notification.id}">Resolve</button>`
          : '<span class="machine-state scheduled">Scheduled</span>'}
      </td>
    </tr>
  `).join("");

  const badge = document.querySelector("#notificationBadge");
  badge.textContent = String(unreadCount);
  badge.hidden = unreadCount === 0;
  badge.setAttribute("aria-label", `${unreadCount} unread ${unreadCount === 1 ? "alert" : "alerts"}`);
  notificationButton.setAttribute(
    "aria-label",
    unreadCount ? `Notifications, ${unreadCount} unread ${unreadCount === 1 ? "alert" : "alerts"}` : "Notifications"
  );
  document.querySelector("#notificationSummary").textContent =
    `${unreadCount} unread ${unreadCount === 1 ? "alert" : "alerts"}`;
  document.querySelector("#notificationList").innerHTML = current.length
    ? current.map((notification) => `
        <button class="notification-entry ${notification.unread ? "unread" : ""}" type="button" data-open-notification="${notification.id}">
          <span class="alert-icon ${notification.style}" aria-hidden="true">${notification.icon}</span>
          <span><strong>${notification.title}</strong><small>${notification.machine} • ${notification.detail} · ${notification.time}</small></span>
          <i class="notification-unread-dot" aria-hidden="true"></i>
        </button>
      `).join("")
    : '<div class="notification-empty">You’re all caught up.</div>';
}

function resolveNotification(id) {
  const notification = notifications.find((item) => item.id === id);
  if (!notification || notification.type !== "active") return;
  notification.resolved = true;
  notification.unread = false;
  renderNotifications();
}

document.querySelector("#alertsList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-resolve-alert]");
  if (button) resolveNotification(button.dataset.resolveAlert);
});
document.querySelector("#maintenanceAlertRows").addEventListener("click", (event) => {
  const button = event.target.closest("[data-resolve-alert]");
  if (button) resolveNotification(button.dataset.resolveAlert);
});
document.querySelector("#notificationList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-open-notification]");
  if (!button) return;
  const notification = notifications.find((item) => item.id === button.dataset.openNotification);
  if (notification) notification.unread = false;
  renderNotifications();
  document.querySelector("#notificationPopover").hidden = true;
  document.querySelector("#notificationButton").setAttribute("aria-expanded", "false");
  window.location.hash = "maintenance";
});

const notificationPopover = document.querySelector("#notificationPopover");
const notificationButton = document.querySelector("#notificationButton");
notificationButton.addEventListener("click", () => {
  notificationPopover.hidden = !notificationPopover.hidden;
  notificationButton.setAttribute("aria-expanded", String(!notificationPopover.hidden));
});
document.querySelector("#markAllRead").addEventListener("click", () => {
  notifications.forEach((notification) => { notification.unread = false; });
  renderNotifications();
});
document.querySelector("#notificationViewAll").addEventListener("click", () => {
  notificationPopover.hidden = true;
  notificationButton.setAttribute("aria-expanded", "false");
  window.location.hash = "maintenance";
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".notification-wrap")) {
    notificationPopover.hidden = true;
    notificationButton.setAttribute("aria-expanded", "false");
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    notificationPopover.hidden = true;
    notificationButton.setAttribute("aria-expanded", "false");
  }
});
renderNotifications();

const viewTitles = {
  overview: "Harvester Command Center",
  fleet: "Fleet",
  features: "Harvester Features",
  maintenance: "Maintenance",
  reports: "Reports",
  settings: "Settings"
};

function showView(view) {
  const targetView = viewTitles[view] ? view : "overview";
  document.querySelectorAll(".page-view").forEach((page) => {
    page.classList.toggle("active", page.dataset.page === targetView);
  });
  document.querySelectorAll(".nav-item[data-view]").forEach((item) => {
    item.classList.toggle("active", item.dataset.view === targetView);
  });
  document.querySelector(".topbar-title h1").textContent = viewTitles[targetView];
  document.querySelector(".sidebar").classList.remove("open");
  if (targetView === "overview" && !document.body.classList.contains("auth-active")) {
    initializeMachineMap();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-item[data-view]").forEach((item) => {
  item.addEventListener("click", () => {
    const view = item.dataset.view;
    if (window.location.hash !== `#${view}`) {
      window.location.hash = view;
    } else {
      showView(view);
    }
  });
});

window.addEventListener("hashchange", () => showView(window.location.hash.slice(1)));
document.querySelector("#viewAlerts").addEventListener("click", () => {
  window.location.hash = "maintenance";
});

let profile = null;
let accessToken = null;

function updateProfileDisplay() {
  document.querySelector(".profile strong").textContent = profile.name;
  document.querySelector(".profile span").textContent = profile.role === "admin" ? "Administrator" : "User";
  document.querySelector(".profile .avatar").textContent = profile.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function fillProfileForm() {
  document.querySelector("#profileName").value = profile.name;
  document.querySelector("#profileEmail").value = profile.email;
  document.querySelector("#profileRole").value = profile.role === "admin" ? "Administrator" : "User";
  document.querySelector("#profileRegion").value = profile.region;
}

function setProfile(nextProfile) {
  profile = nextProfile;
  updateProfileDisplay();
  fillProfileForm();
}

async function readApiResponse(response) {
  const data = response.status === 204 ? null : await response.json();
  if (!response.ok) {
    const error = new Error(data?.error || "The request could not be completed.");
    error.status = response.status;
    throw error;
  }
  return data;
}

async function refreshAccessToken() {
  const response = await fetch("/api/auth/refresh", {
    method: "POST",
    credentials: "same-origin"
  });
  const data = await readApiResponse(response);
  accessToken = data.accessToken;
  return data.user;
}

async function apiRequest(url, options = {}, retryAuth = true) {
  const headers = new Headers(options.headers || {});
  if (options.body) headers.set("Content-Type", "application/json");
  if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);
  const response = await fetch(url, {
    ...options,
    headers,
    credentials: "same-origin"
  });

  if (response.status === 401 && retryAuth && url !== "/api/auth/refresh") {
    try {
      await refreshAccessToken();
    } catch (error) {
      accessToken = null;
      throw error;
    }
    return apiRequest(url, options, false);
  }
  return readApiResponse(response);
}

document.querySelector("#profileForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const preferences = [...document.querySelectorAll(".setting-row input[name='notification']")]
    .map((input) => input.checked);

  try {
    const data = await apiRequest("/api/auth/me", {
      method: "PATCH",
      body: JSON.stringify({
        name: String(formData.get("name")).trim(),
        region: String(formData.get("region")).trim()
      })
    });
    setProfile(data.user);
    localStorage.setItem("terraTrackNotificationPreferences", JSON.stringify(preferences));
    document.querySelector("#settingsMessage").textContent = "Account and preferences saved.";
  } catch (error) {
    document.querySelector("#settingsMessage").textContent = error.message;
  }
});

const savedPreferences = localStorage.getItem("terraTrackNotificationPreferences");
if (savedPreferences) {
  const values = JSON.parse(savedPreferences);
  document.querySelectorAll(".setting-row input[name='notification']").forEach((input, index) => {
    input.checked = Boolean(values[index]);
  });
}

const authScreen = document.querySelector("#authScreen");
const authMessage = document.querySelector("#authMessage");

function setAuthMode(mode) {
  const isSignUp = mode === "signup";
  document.querySelector("#signInForm").hidden = isSignUp;
  document.querySelector("#signUpForm").hidden = !isSignUp;
  document.querySelector("#passwordResetForm").hidden = true;
  document.querySelector("#passwordUpdateForm").hidden = true;
  document.querySelector(".auth-tabs").hidden = false;
  document.querySelector("#authTitle").textContent = isSignUp ? "Create your account" : "Welcome back";
  document.querySelector("#authSubtitle").textContent = isSignUp
    ? "Create an account to open your fleet dashboard."
    : "Sign in to continue to your fleet dashboard.";
  document.querySelectorAll(".auth-tab").forEach((tab) => {
    const active = tab.dataset.authMode === mode;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  authMessage.textContent = "";
}

function openDashboard() {
  authScreen.hidden = true;
  document.body.classList.remove("auth-active");
  showView(window.location.hash.slice(1) || "overview");
}

document.querySelectorAll(".auth-tab").forEach((tab) => {
  tab.addEventListener("click", () => setAuthMode(tab.dataset.authMode));
});

document.querySelector("#forgotPassword").addEventListener("click", () => {
  document.querySelector("#signInForm").hidden = true;
  document.querySelector("#signUpForm").hidden = true;
  document.querySelector("#passwordUpdateForm").hidden = true;
  document.querySelector(".auth-tabs").hidden = true;
  document.querySelector("#passwordResetForm").hidden = false;
  document.querySelector("#passwordResetForm input[name='email']").value =
    document.querySelector("#signInForm input[name='email']").value;
  document.querySelector("#authTitle").textContent = "Reset your password";
  document.querySelector("#authSubtitle").textContent = "Enter your email and we’ll send a password reset link.";
  authMessage.textContent = "";
});

document.querySelector("#backToSignIn").addEventListener("click", () => setAuthMode("signin"));

document.querySelector("#cancelPasswordUpdate").addEventListener("click", () => {
  history.replaceState(null, "", window.location.pathname);
  setAuthMode("signin");
});

document.querySelector("#passwordResetForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = String(new FormData(event.currentTarget).get("email")).trim();
  authMessage.textContent = "";
  try {
    const data = await apiRequest("/api/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email })
    }, false);
    authMessage.textContent = data.message;
    if (data.resetUrl) {
      const link = document.createElement("a");
      link.href = data.resetUrl;
      link.textContent = "Open reset link";
      link.rel = "noopener";
      authMessage.append(document.createTextNode(" "), link);
    }
  } catch (error) {
    authMessage.textContent = error.message;
  }
});

document.querySelector("#passwordUpdateForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const password = String(formData.get("password"));
    const confirmPassword = String(formData.get("confirmPassword"));
    if (password !== confirmPassword) {
      authMessage.textContent = "The passwords do not match.";
      return;
    }

    const token = new URLSearchParams(window.location.search).get("resetToken");
    if (!token) {
      authMessage.textContent = "The reset link is invalid. Request a new one.";
      return;
    }

    authMessage.textContent = "";
    try {
      const data = await apiRequest("/api/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ token, password })
      }, false);
      history.replaceState(null, "", window.location.pathname);
      event.currentTarget.reset();
      setAuthMode("signin");
      authMessage.textContent = data.message;
    } catch (error) {
      authMessage.textContent = error.message;
    }
});

document.querySelector("#signInForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  authMessage.textContent = "";
  try {
    const data = await apiRequest("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: String(formData.get("email")).trim(),
        password: String(formData.get("password"))
      })
    }, false);
    accessToken = data.accessToken;
    setProfile(data.user);
    openDashboard();
  } catch (error) {
    authMessage.textContent = error.message;
  }
});

document.querySelector("#signUpForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const password = String(formData.get("password"));
  const confirmPassword = String(formData.get("confirmPassword"));
  if (password !== confirmPassword) {
    authMessage.textContent = "The passwords do not match.";
    return;
  }

  authMessage.textContent = "";
  try {
    const data = await apiRequest("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        name: String(formData.get("name")).trim(),
        email: String(formData.get("email")).trim(),
        password
      })
    }, false);
    accessToken = data.accessToken;
    setProfile(data.user);
    openDashboard();
  } catch (error) {
    authMessage.textContent = error.message;
  }
});

document.querySelector(".more-btn").addEventListener("click", () => {
  const menu = document.querySelector("#profileMenu");
  menu.hidden = !menu.hidden;
});

document.querySelector("#profileMenu [data-view='settings']").addEventListener("click", () => {
  document.querySelector("#profileMenu").hidden = true;
  window.location.hash = "settings";
});

async function signOut() {
  try {
    await apiRequest("/api/auth/logout", { method: "POST" }, false);
  } catch (error) {
    document.querySelector("#settingsMessage").textContent = error.message;
  }
  accessToken = null;
  profile = null;
  document.querySelector("#profileMenu").hidden = true;
  document.body.classList.add("auth-active");
  authScreen.hidden = false;
  setAuthMode("signin");
  document.querySelector("#signInForm").reset();
  history.replaceState(null, "", window.location.pathname);
}

document.querySelector("#signOut").addEventListener("click", signOut);
document.querySelector("#signOutSettings").addEventListener("click", signOut);

async function restoreSession() {
  document.body.classList.add("auth-active");
  if (new URLSearchParams(window.location.search).has("resetToken")) {
    document.querySelector("#signInForm").hidden = true;
    document.querySelector("#signUpForm").hidden = true;
    document.querySelector("#passwordResetForm").hidden = true;
    document.querySelector("#passwordUpdateForm").hidden = false;
    document.querySelector(".auth-tabs").hidden = true;
    document.querySelector("#authTitle").textContent = "Choose a new password";
    document.querySelector("#authSubtitle").textContent = "Enter your new password to finish resetting your account.";
    return;
  }
  try {
    setProfile(await refreshAccessToken());
    openDashboard();
  } catch (error) {
    if (error.status !== 401) {
      authMessage.textContent = "Unable to connect to the account service. Please try again.";
    }
  }
}
restoreSession();

document.querySelector(".menu-toggle").addEventListener("click", () => {
  document.querySelector(".sidebar").classList.toggle("open");
});

renderFeatures();
renderChart("week");
renderReportChart("week");
showView(window.location.hash.slice(1) || "overview");
