import { useState, useEffect } from "react";
import API from "../services/api";

export default function Matches() {
  const [matches, setMatches] = useState([]);

  const fetchMatches = async () => {
    const res = await API.get("/matches");
    setMatches(res.data);
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Matches</h2>
      <ul>
        {matches.map((match) => (
          <li key={match.id} className="border p-2 mb-2">
            {match.team1} vs {match.team2} at {match.scheduled_at}
          </li>
        ))}
      </ul>
    </div>
  );
}
