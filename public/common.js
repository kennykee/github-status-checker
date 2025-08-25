$(function () {
  const now = new Date();
  const fiveHoursAgo = new Date(now.getTime() - 5 * 60 * 60 * 1000);
  const formatted = fiveHoursAgo.toISOString().slice(0, 10);

  $("#from-date").val(formatDateTimeLocal(fiveHoursAgo));
  $("#to-date").val(formatDateTimeLocal(now));

  $("#apply-filter").on("click", function () {
    const fromDate = $("#from-date").val();
    const toDate = $("#to-date").val();
    getRecords(fromDate, toDate);
  });

  $("#download-report").on("click", function () {
    downloadCSV();
  });

  $(".table").on("click", ".header-field", function () {
    //TODO: sort table
  });

  //Init
  getRecords($("#from-date").val(), $("#to-date").val());
});

const getRecords = async (fromDate, toDate) => {
  try {
    let url = "/record";
    if (fromDate && toDate) {
      url += `?fromDate=${fromDate}&toDate=${toDate}`;
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Server error response");
    }
    const data = await response.json();

    /* Only latest results as per requirements */

    /* Main status */
    $("#main-status-datetime").text(new Date(data.createdAt).toLocaleString());
    $("#main-status-description").text(data.description);
    $("#main-status-indicator").text(data.indicator);

    /* Component statuses */
    const componentStatuses = JSON.parse(data.componentStatuses);
    const tbody = $("#component-statuses-table tbody");
    tbody.empty();
    componentStatuses.forEach((component) => {
      const row = `<tr>
        <td>${component.name}</td>
        <td>${component.status}</td>
      </tr>`;
      tbody.append(row);
    });

    /* Incidents */
    let incidents = JSON.parse(data.incidents);
    //filter to fromDate and toDate
    incidents = incidents.filter((incident) => {
      const incidentDate = new Date(incident.created_at);
      return incidentDate >= new Date(fromDate) && incidentDate <= new Date(toDate);
    });
    const incidentsTbody = $("#incidents-table tbody");
    incidentsTbody.empty();
    incidents.forEach((incident) => {
      const row = `<tr>
        <td>${new Date(incident.created_at).toLocaleString()}</td>  
        <td>${incident.name}</td>
        <td>${incident.status}</td>
        <td>${incident.impact}</td>
      </tr>`;
      incidentsTbody.append(row);
    });
    if (incidents.length === 0) {
      incidentsTbody.append("<tr><td colspan='4'>No incidents found in the selected hour range.</td></tr>");
    }

    /* Maintenances */
    let maintenances = JSON.parse(data.maintenances);
    //filter to fromDate and toDate
    maintenances = maintenances.filter((maintenance) => {
      const maintenanceDate = new Date(maintenance.created_at);
      return maintenanceDate >= new Date(fromDate) && maintenanceDate <= new Date(toDate);
    });
    const maintenancesTbody = $("#maintenances-table tbody");
    maintenancesTbody.empty();
    maintenances.forEach((maintenance) => {
      const row = `<tr>
        <td>${new Date(maintenance.created_at).toLocaleString()}</td>  
        <td>${maintenance.name}</td>
        <td>${maintenance.status}</td>
        <td>${maintenance.impact}</td>
      </tr>`;
      maintenancesTbody.append(row);
    });
    if (maintenances.length === 0) {
      maintenancesTbody.append("<tr><td colspan='4'>No maintenances found in the selected hour range.</td></tr>");
    }
  } catch (error) {
    console.error("Error fetching records:", error);
    alert("Error fetching records. Please try again later.");
  }
};

const downloadCSV = () => {
  alert("To be implemented - Download CSV Report");
  return;
  const table = document.getElementById("myTable");
  let csv = [];

  for (let row of table.rows) {
    let cols = [];
    for (let cell of row.cells) {
      // Escape quotes in cell values
      let text = cell.innerText.replace(/"/g, '""');
      cols.push(`"${text}"`);
    }
    csv.push(cols.join(","));
  }

  const blob = new Blob([csv.join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "table.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};

function formatDateTimeLocal(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return (
    date.getFullYear() +
    "-" +
    pad(date.getMonth() + 1) +
    "-" +
    pad(date.getDate()) +
    "T" +
    pad(date.getHours()) +
    ":" +
    pad(date.getMinutes())
  );
}
