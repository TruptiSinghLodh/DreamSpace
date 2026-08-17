import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import RoomPlanner from "./pages/RoomPlanner";
import FurniturePicker from "./pages/FurniturePicker";
import Editor3D from "./pages/Editor3D";
import Walkthrough from "./pages/Walkthrough";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/project/:id/plan"
          element={<RoomPlanner />}
        />

        <Route
          path="/project/:id/furniture"
          element={<FurniturePicker />}
        />

        <Route
          path="/project/:id/editor"
          element={<Editor3D />}
        />

        <Route
          path="/project/:id/walkthrough"
          element={<Walkthrough />}
        />

        <Route
          path="*"
          element={
            <div
              style={{
                color: "white",
                background: "#11141b",
                minHeight: "100vh",
                padding: 40,
                fontSize: 30,
              }}
            >
              Route not found
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;