import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { SignIn } from './pages/SignIn';
import { AvatarSelection } from './pages/AvatarSelection';
import { VirtualTryOn } from './pages/VirtualTryOn';
import { Profile } from './pages/Profile';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <>{children}</> : <Navigate to="/" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SignIn />} />
        <Route
          path="/avatar-selection"
          element={
            <ProtectedRoute>
              <AvatarSelection />
            </ProtectedRoute>
          }
        />
        <Route
          path="/virtual-tryon"
          element={
            <ProtectedRoute>
              <VirtualTryOn />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
