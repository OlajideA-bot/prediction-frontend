import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'
import Login from './pages/Login'
import Register from './pages/Register'
import PublicPredictions from './pages/PublicPredictions'
import Today from './pages/Today'
import Vip from './pages/Vip'
import Accumulator from './pages/Accumulator'
import BetOfDay from './pages/BetOfDay'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<PublicPredictions />} />
            <Route path="today" element={<Today />} />
            <Route path="vip" element={<Vip />} />
            <Route path="accumulator" element={<Accumulator />} />
            <Route path="bet-of-day" element={<BetOfDay />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
