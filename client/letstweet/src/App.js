import { useState } from "react";
import "./index.css";
import { ToastContainer } from "react-toastify";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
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
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;