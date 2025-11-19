import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AttendeeRegPage from './pages/AttendeeRegPage';
import AttendeeCheckPage from './pages/AttendeeCheckPage';
import LoginPage from "./pages/LoginPage";

function App() {

  return (
    <>
      
      <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LoginPage/>} />
          <Route path="/reg" element={<AttendeeRegPage/>} />
          <Route path="/check" element={<AttendeeCheckPage/>} />
        </Routes>
      </div>
    </Router>
    </>
  )
}

export default App
