import axios from "axios";

export const API = axios.create({
  baseURL: "http://localhost:5000/api", // backend base URL
});

// Example test call
export const getRoads = () => API.get("/traffic/roads");
export const getVehicles = () => API.get("/traffic/vehicles");
