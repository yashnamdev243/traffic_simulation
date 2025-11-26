import { startSimulation, stopSimulation } from "../services/simulationEngine.js";

export default function registerTrafficSocket(io) {
  const ns = io.of("/traffic");

  ns.on("connection", (socket) => {
    console.log("🔌 Client Connected:", socket.id);

    socket.on("simulation:start", (config) => {
      startSimulation(ns, config);
    });

    socket.on("simulation:stop", () => {
      stopSimulation();
    });

    socket.on("disconnect", () => {
      console.log("❌ Client Disconnected:", socket.id);
    });
  });
}
