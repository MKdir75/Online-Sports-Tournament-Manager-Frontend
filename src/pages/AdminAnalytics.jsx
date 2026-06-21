import { useState, useEffect } from "react";
import API from "../services/api";

export default function AdminAnalytics() {
  const [analytics, setAnalytics] = useState(null);

  const fetchAnalytics = async () => {
    try {
      const res = await API.get("/admin/analytics");
      setAnalytics(res.data);
    } catch (err) {
      alert("Unauthorized or error fetching analytics");
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  if (!analytics) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Admin Analytics</h2>
      <div className="space-y-2">
        <p>Total Teams: {analytics.total_teams}</p>
        <p>Total Matches: {analytics.total_matches}</p>
        <p>Completed Matches: {analytics.completed_matches}</p>
        <p>Total Scores: {analytics.total_scores}</p>
      </div>
    </div>
  );
}
