import { useState, useEffect } from "react";
import API from "../services/api";

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [name, setName] = useState("");
  const [coach, setCoach] = useState("");
  const [players, setPlayers] = useState("");

  const fetchTeams = async () => {
    const res = await API.get("/teams");
    setTeams(res.data);
  };

  const handleRegister = async () => {
    await API.post("/teams/register", { name, coach, players });
    fetchTeams();
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Teams</h2>
      <div className="mb-4">
        <input
          placeholder="Team Name"
          className="border p-2 mr-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Coach"
          className="border p-2 mr-2"
          value={coach}
          onChange={(e) => setCoach(e.target.value)}
        />
        <input
          placeholder="Players"
          className="border p-2 mr-2"
          value={players}
          onChange={(e) => setPlayers(e.target.value)}
        />
        <button
          onClick={handleRegister}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Register Team
        </button>
      </div>

      <ul>
        {teams.map((team) => (
          <li key={team.id} className="border p-2 mb-2">
            {team.name} - Coach: {team.coach}
          </li>
        ))}
      </ul>
    </div>
  );
}
