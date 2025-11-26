let vehicles = [];
let interval = null;

export const startSimulation = (io, { vehicleCount = 10 }) => {
  console.log("▶️ Simulation started");

  vehicles = Array.from({ length: vehicleCount }).map((_, i) => ({
    id: i + 1,
    lat: 23.0300 + Math.random() * 0.01,
    lng: 72.5800 + Math.random() * 0.01,
    speed: 20 + Math.random() * 30
  }));

  interval = setInterval(() => {
    vehicles = vehicles.map((v) => ({
      ...v,
      lat: v.lat + (Math.random() - 0.5) * 0.001,
      lng: v.lng + (Math.random() - 0.5) * 0.001
    }));

    io.emit("simulation:update", vehicles);
  }, 1000);
};

export const stopSimulation = () => {
  console.log("⏸ Simulation stopped");
  clearInterval(interval);
};
