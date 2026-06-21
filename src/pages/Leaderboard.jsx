import { useState, useEffect } from "react";
import API from "../services/api";

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);

  const fetchLeaderboard = async () => {
    const res = await API.get("/leaderboard");
    setLeaderboard(res.data);
  };

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Leaderboard</h2>
      <ul>
        {leaderboard.map((team) => (
          <li key={team.id} className="border p-2 mb-2">
            {team.name} - Points: {team.points}
          </li>
        ))}
      </ul>
    </div>
  );
}
