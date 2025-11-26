import { useEffect, useState } from "react";
import { getRoads } from "../api/api";

const TestConnection = () => {
  const [roads, setRoads] = useState([]);

  useEffect(() => {
    getRoads()
      .then((res) => {
        console.log("API Response:", res.data);
        setRoads(res.data);
      })
      .catch((err) => console.error("API Error:", err));
  }, []);

  return (
    <div>
      <h1>Test Backend Connection</h1>
      <ul>
        {roads.map((road) => (
          <li key={road.id}>{road.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default TestConnection;
