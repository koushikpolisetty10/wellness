import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import DailyCheckin from './pages/DailyCheckin';
import InstitutionPortal from './pages/InstitutionPortal';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="checkin" element={<DailyCheckin />} />
          <Route path="analytics" element={<div>Analytics View</div>} />
          <Route path="goals" element={<div>Goal Setter View</div>} />
          <Route path="planner" element={<div>Study Planner View</div>} />
        </Route>
        
        {/* Admin/Institution routes */}
        <Route path="/institution" element={<InstitutionPortal />} />
      </Routes>
    </Router>
  );
}

export default App;
