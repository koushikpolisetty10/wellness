const DailyCheckin = () => {
  return (
    <div className="daily-checkin">
      <h2>Daily Wellness Check-In</h2>
      <form>
        <div>
          <label>Hours Slept (0-12):</label>
          <input type="range" min="0" max="12" defaultValue="7" />
        </div>
        <div>
          <label>Sleep Quality (1-5):</label>
          <input type="range" min="1" max="5" defaultValue="3" />
        </div>
        <div>
          <label>Stress Level (1-10):</label>
          <input type="range" min="1" max="10" defaultValue="5" />
        </div>
        <div>
          <label>Mood:</label>
          <select>
            <option>😊 Great</option>
            <option>😌 Good</option>
            <option>😐 Okay</option>
            <option>😔 Bad</option>
            <option>😭 Awful</option>
          </select>
        </div>
        <button type="submit">Submit Check-In</button>
      </form>
    </div>
  );
};

export default DailyCheckin;
