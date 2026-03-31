const Dashboard = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Home</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h3 className="text-gray-500 text-sm font-medium">Wellness Score</h3>
          <p className="text-4xl font-bold text-indigo-600 mt-2">85/100</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h3 className="text-gray-500 text-sm font-medium">Current Streak</h3>
          <p className="text-4xl font-bold text-green-500 mt-2">12 Days 🔥</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h3 className="text-gray-500 text-sm font-medium">AI Tip of the Day</h3>
          <p className="text-sm text-gray-800 mt-2 italic">
            "Your stress spikes every Monday. Try shifting your Sunday study session earlier."
          </p>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h3 className="text-lg font-semibold mb-4">Recent Activity (Last 7 Days)</h3>
        {/* TODO: Add Recharts sparklines here */}
        <p className="text-gray-400 italic">Charts placeholder</p>
      </div>
    </div>
  );
};

export default Dashboard;
