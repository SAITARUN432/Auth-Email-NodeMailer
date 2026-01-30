import { Routes, Route } from "react-router-dom";
import SignUpWithEmail from "./Components/signUpWithEmail";
import PrivateComponent from "./Components/PrivateComponent";
import Dashboard from "./Components/Dashboard";
import LandingPage from "./Components/LandingPage";
import "./App.css";

function App() {
  return (
    <div>
      <Routes>
        <Route
          path="/dashboard"
          element={
            <PrivateComponent>
              <Dashboard />
            </PrivateComponent>
          }
        />
        <Route path="/" element={<LandingPage />} />
        <Route path="/SignUpWithEmail" element={<SignUpWithEmail />} />
      </Routes>
    </div>
  );
}

export default App;
