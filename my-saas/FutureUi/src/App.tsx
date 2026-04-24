import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Dashboard } from './pages/Dashboard';
import { AirtimeRecharge } from './pages/AirtimeRecharge';
import { DataBundles } from './pages/DataBundles';
import { CableTV } from './pages/CableTV';
import { ElectricityBill } from './pages/ElectricityBill';
import { AirtimeToCash } from './pages/AirtimeToCash';
import { BulkSMS } from './pages/BulkSMS';
import { VirtualNumber } from './pages/VirtualNumber';
import { ESim } from './pages/ESim';
import { USDT } from './pages/USDT';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
export function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };
  return <div className={isDarkMode ? 'dark' : ''}>
      <BrowserRouter>
        <Routes>
          <Route path="/landing" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/" element={<DashboardLayout toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode}>
                <Dashboard />
              </DashboardLayout>} />
          <Route path="/airtime" element={<DashboardLayout toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode}>
                <AirtimeRecharge />
              </DashboardLayout>} />
          <Route path="/data" element={<DashboardLayout toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode}>
                <DataBundles />
              </DashboardLayout>} />
          <Route path="/cable-tv" element={<DashboardLayout toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode}>
                <CableTV />
              </DashboardLayout>} />
          <Route path="/electricity" element={<DashboardLayout toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode}>
                <ElectricityBill />
              </DashboardLayout>} />
          <Route path="/airtime-to-cash" element={<DashboardLayout toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode}>
                <AirtimeToCash />
              </DashboardLayout>} />
          <Route path="/bulk-sms" element={<DashboardLayout toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode}>
                <BulkSMS />
              </DashboardLayout>} />
          <Route path="/virtual-number" element={<DashboardLayout toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode}>
                <VirtualNumber />
              </DashboardLayout>} />
          <Route path="/esim" element={<DashboardLayout toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode}>
                <ESim />
              </DashboardLayout>} />
          <Route path="/usdt" element={<DashboardLayout toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode}>
                <USDT />
              </DashboardLayout>} />
        </Routes>
      </BrowserRouter>
    </div>;
}