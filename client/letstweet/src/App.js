import { useState } from "react";
import "./index.css";
import { ToastContainer } from "react-toastify";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Register from "./pages/Register";
import Login from "./pages/Login";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [users, setUsers] = useState([]);
  const [loggedin, setLoggedIn] = useState(false);

  return (
    <Router>
      <Navbar loggedin={loggedin} setLoggedIn={setLoggedIn} />
      <ToastContainer />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <div className="tweets-container">
                <h2>Explore tweets on LetsTweet</h2>
              </div>
            }
          />
          <Route path="/register" element={<Register setUsers={setUsers} />} />
          <Route path="/login" element={<Login setLoggedIn={setLoggedIn} />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;