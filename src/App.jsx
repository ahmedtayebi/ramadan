import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Home from './pages/Home'
import PrayerTimes from './pages/PrayerTimes'
import Dhikr from './pages/Dhikr'
import DailyProgram from './pages/DailyProgram'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'

export default function App() {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/prayer" element={<PrayerTimes />} />
        <Route path="/dhikr" element={<Dhikr />} />
        <Route path="/program" element={<DailyProgram />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  )
}
