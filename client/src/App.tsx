import { useAuth0 } from "@auth0/auth0-react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import { ProtectedRoute } from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const {isLoading} = useAuth0();

  if (isLoading) return <div>Loading...</div>

  return (
    <BrowserRouter>
      <Routes>
        
      <Route path="/" element={<LandingPage />} />
      <Route path="/dashboard" element={<ProtectedRoute component = {Dashboard} />} />

      </Routes>
    </BrowserRouter>
  )
}
