import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { FloatingShapes } from './components/FloatingShapes';
import { Landing } from './pages/Landing';
import { Events } from './pages/Events';
import { About } from './pages/About';
import { Programs } from './pages/Programs';
import { Forum } from './pages/Forum';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { ResetPassword } from './pages/ResetPassword';
import { EventDetail } from './pages/EventDetail';
import { PaymentDetail } from './pages/PaymentDetail';
import { PaymentSuccess } from './pages/PaymentSuccess';
import { Dashboard } from './pages/Dashboard';
import { Certificates } from './pages/Certificates';

export default function App() {
  return (
    <Router>
      <div className="relative min-h-screen">
        <FloatingShapes />
        <Navigation />
        <div className="relative z-10">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/events" element={<Events />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/forum" element={<Forum />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/event/:id" element={<EventDetail />} />
            <Route path="/payment-detail" element={<PaymentDetail />} />
            <Route path="/payment-success" element={<PaymentSuccess />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/certificates" element={<Certificates />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}