import { useState } from "react";
import API from "../services/api";

export default function Scores() {
  const [teamId, setTeamId] = useState("");
  const [matchId, setMatchId] = useState("");
  const [points, setPoints] = useState("");

  const handleUpdate = async () => {
    await API.post("/scores/update", { team_id: teamId, match_id: matchId, points });
    alert("Score updated!");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Update Scores</h2>
      <input
        placeholder="Team ID"
        className="border p-2 mr-2"
        value={teamId}
        onChange={(e) => setTeamId(e.target.value)}
      />
      <input
        placeholder="Match ID"
        className="border p-2 mr-2"
        value={matchId}
        onChange={(e) => setMatchId(e.target.value)}
      />
      <input
        placeholder="Points"
        className="border p-2 mr-2"
        value={points}
        onChange={(e) => setPoints(e.target.value)}
      />
      <button
        onClick={handleUpdate}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Update
      </button>
    </div>
  );
}
