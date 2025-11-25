import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/login-form';

import { Toaster } from 'sonner';

export default function App() {
  return (
    <BrowserRouter>
      <Toaster richColors />

      <Routes>
        <Route path='/login' element={<LoginPage />} />

        {/* other routes */}
      </Routes>
    </BrowserRouter>
  );
}
