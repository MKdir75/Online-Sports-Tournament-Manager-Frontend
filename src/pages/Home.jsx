export default function Home() {
  return (
    <div className="flex flex-col items-center mt-10">
      <h2 className="text-3xl font-bold mb-4 text-blue-600">
        Welcome to Sports Tournament Manager
      </h2>
      <p className="text-gray-700 mb-6">
        Manage teams, matches, scores, and view the leaderboard easily.
      </p>
      <p className="text-gray-500">
        Please <span className="font-semibold">Login</span> or{" "}
        <span className="font-semibold">Register</span> to continue.
      </p>
    </div>
  );
}
