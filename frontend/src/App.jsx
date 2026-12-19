import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Splash from './pages/Splash';
import Login from './pages/Login';
import MyTraining from './pages/MyTraining';
import Experience from './pages/Experience';
import AddMachine from './pages/AddMachine';
import Safety from './pages/Safety';
import SafetyGuides from './pages/SafetyGuides';
import More from './pages/More';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/training" element={<MyTraining />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/add-machine" element={<AddMachine />} />
        <Route path="/safety" element={<Safety />} />
        <Route path="/safety-guides" element={<SafetyGuides />} />
        <Route path="/more" element={<More />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
