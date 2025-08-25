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
    const sortType = $(this).data("field");
    const sortOrder = $(this).closest(".table").data("order") === "asc" ? "desc" : "asc";
    $(this).closest(".table").data("sort", sortType);
    $(this).closest(".table").data("order", sortOrder);
    getRecords($("#from-date").val(), $("#to-date").val());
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
    const sortType = $("#component-statuses-table").data("sort");
    if (sortType) {
      const sortOrder = $("#component-statuses-table").data("order") || "asc";
      componentStatuses.sort((a, b) => {
        if (a[sortType] < b[sortType]) return sortOrder === "asc" ? -1 : 1;
        if (a[sortType] > b[sortType]) return sortOrder === "asc" ? 1 : -1;
        return 0;
      });
    }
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
    const sortTypeIncidents = $("#incidents-table").data("sort");
    if (sortTypeIncidents) {
      const sortOrder = $("#incidents-table").data("order") || "asc";
      incidents.sort((a, b) => {
        if (a[sortTypeIncidents] < b[sortTypeIncidents]) return sortOrder === "asc" ? -1 : 1;
        if (a[sortTypeIncidents] > b[sortTypeIncidents]) return sortOrder === "asc" ? 1 : -1;
        return 0;
      });
    }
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
    const sortTypeMaintenances = $("#maintenances-table").data("sort");
    if (sortTypeMaintenances) {
      const sortOrder = $("#maintenances-table").data("order") || "asc";
      maintenances.sort((a, b) => {
        if (a[sortTypeMaintenances] < b[sortTypeMaintenances]) return sortOrder === "asc" ? -1 : 1;
        if (a[sortTypeMaintenances] > b[sortTypeMaintenances]) return sortOrder === "asc" ? 1 : -1;
        return 0;
      });
    }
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
  const tableIds = ["main-status-table", "component-statuses-table", "incidents-table", "maintenances-table"];
  let csvContent = "";

  $.each(tableIds, function (idx, tableId) {
    const $table = $("#" + tableId);
    if ($table.length === 0) return;

    // Header
    csvContent += `"${tableId.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}"\n`;

    // Get headers
    const headers = $table
      .find("thead th")
      .map(function () {
        return '"' + $(this).text().replace(/"/g, '""') + '"';
      })
      .get(); // .get() converts jQuery object to array
    csvContent += headers.join(",") + "\n";

    // Get rows
    $table.find("tbody tr").each(function () {
      const cells = $(this)
        .find("td")
        .map(function () {
          return '"' + $(this).text().replace(/"/g, '""') + '"';
        })
        .get();
      csvContent += cells.join(",") + "\n";
    });

    // Add a blank line between tables
    if (idx < tableIds.length - 1) csvContent += "\n";
  });

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = $("<a></a>") // create jQuery link
    .attr("href", URL.createObjectURL(blob))
    .attr("download", `github_status_report_${new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-")}.csv`)
    .appendTo("body");

  link[0].click(); // native click
  link.remove();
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
