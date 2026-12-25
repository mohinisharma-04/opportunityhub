import Assistant from './pages/Assistant';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Opportunities from "./pages/Opportunities";
import OpportunityDetails from "./pages/OpportunityDetails";
import Tracker from "./pages/Tracker";
import Resume from "./pages/Resume";
import AddOpportunity from "./pages/AddOpportunity";
import ProtectedRoute from "./components/ProtectedRoute";

const guard = (page) => <ProtectedRoute>{page}</ProtectedRoute>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={guard(<Dashboard />)} />
        <Route path="/opportunities" element={guard(<Opportunities />)} />
        <Route
          path="/opportunities/:id"
          element={guard(<OpportunityDetails />)}
        />
        <Route path="/tracker" element={guard(<Tracker />)} />
        <Route path="/resume" element={guard(<Resume />)} />
        <Route path="/add" element={guard(<AddOpportunity />)} />
        <Route path="/assistant" element={<ProtectedRoute><Assistant /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
