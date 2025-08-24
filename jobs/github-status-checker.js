import dotenv from "dotenv";
import Status from "../models/Status.js";

const GENERAL_STATUS_URL = "https://www.githubstatus.com/api/v2/status.json";
const COMPONENTS_STATUS_URL = "https://www.githubstatus.com/api/v2/components.json";
const INCIDENTS_STATUS_URL = "https://www.githubstatus.com/api/v2/incidents.json";
const MAINTENANCES_STATUS_URL = "https://www.githubstatus.com/api/v2/scheduled-maintenances.json";

dotenv.config();

async function checkGitHubStatus() {
  try {
    const status = Status.build({});

    //General Status
    const statusResponse = await fetch(GENERAL_STATUS_URL);
    if (!statusResponse.ok) throw new Error(`Status : ${statusResponse.status}`);
    const statusData = await statusResponse.json();

    status.description = statusData?.status?.description || "";
    status.indicator = statusData?.status?.indicator || "";

    //Components Status
    const componentsResponse = await fetch(COMPONENTS_STATUS_URL);
    if (!componentsResponse.ok) throw new Error(`Components : ${componentsResponse.status}`);
    const componentsData = await componentsResponse.json();

    status.componentStatuses = JSON.stringify(
      componentsData?.components.map(({ name, status }) => ({
        name,
        status,
      }))
    );

    //Incidents Status
    const incidentsResponse = await fetch(INCIDENTS_STATUS_URL);
    if (!incidentsResponse.ok) throw new Error(`Incidents : ${incidentsResponse.status}`);
    const incidentsData = await incidentsResponse.json();
    status.incidents = JSON.stringify(
      incidentsData?.incidents
        .map(({ impact, name, status, created_at }) => ({
          impact,
          name,
          status,
          created_at,
        }))
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, 10)
    );

    //Maintenances Status
    const maintenancesResponse = await fetch(MAINTENANCES_STATUS_URL);
    if (!maintenancesResponse.ok) throw new Error(`Maintenances : ${maintenancesResponse.status}`);
    const maintenancesData = await maintenancesResponse.json();
    status.maintenances = JSON.stringify(
      maintenancesData?.scheduled_maintenances
        .map(({ impact, name, status, created_at }) => ({
          impact,
          name,
          status,
          created_at,
        }))
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, 10)
    );

    await status.save();
  } catch (err) {
    console.error(`[${new Date().toISOString()}] GitHub Status Check Failed: ${err.message}`);
  }
}

checkGitHubStatus();

setInterval(checkGitHubStatus, parseInt(process.env.GITHUB_CHECK_INTERVAL) * 1000);

console.log(`GitHub Status Service started, checking every ${process.env.GITHUB_CHECK_INTERVAL} seconds`);
