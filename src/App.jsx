import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import Clients from './pages/Clients.jsx'
import Finance from './pages/Finance.jsx'
import Hiring from './pages/Hiring.jsx'
import Sales from './pages/Sales.jsx'
import DesignSystem from './pages/DesignSystem.jsx'
import ClientDetails from './pages/ClientDetails.jsx'
import './App.css'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/clients/:id" element={<ClientDetails />} />
        <Route path="/finance" element={<Finance />} />
        <Route path="/hiring" element={<Hiring />} />
        <Route path="/sales" element={<Sales />} />
        <Route path="/design-system" element={<DesignSystem />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
