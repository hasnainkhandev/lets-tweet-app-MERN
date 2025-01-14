import { useEffect, useState } from "react";
import axios from "axios";
import "./index.css";
import { ToastContainer } from "react-toastify";
import Navbar from "./components/Navbar";
import TweetCard from "./components/TweetCard";
import Footer from "./components/Footer";
import UpdateTweet from "./components/UpdateTweet";
import AddTweet from "./pages/AddTweet";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ManageTweets from "./pages/ManageTweets";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

function App() {
  const [users, setUsers] = useState([]);
  const [loggedin, setLoggedIn] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get("http://localhost:5000");
      const data = await res.data;
      setUsers(data);
    };

    fetchData();
  }, [users]);

  return (
    <Router>
      <Navbar loggedin={loggedin} setLoggedIn={setLoggedIn} />
      <ToastContainer />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <div className="tweets-container">
                  <h2>
                    {loggedin &&
                      `Welcome ${capitalize(
                        localStorage.getItem("username")
                      )}, `}
                    Explore tweets on LetsTweet
                  </h2>
                  {users.length === 0 ? (
                    <h3 className="jumbotron">No tweets so far</h3>
                  ) : (
                    users.map((user) => (
                      <TweetCard
                        key={user._id}
                        user={user}
                        showUpdateDeleteBtns={false}
                        setUsers={setUsers}
                      />
                    ))
                  )}
                </div>
              </>
            }
          />
          <Route path="/register" element={<Register setUsers={setUsers} />} />
          <Route path="/login" element={<Login setLoggedIn={setLoggedIn} />} />
          <Route
            path="/add_tweet"
            element={
              loggedin ? (
                <AddTweet setUsers={setUsers} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/manage_tweets"
            element={
              loggedin ? (
                <ManageTweets setUsers={setUsers} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/manage_tweets/update/:tweetId"
            element={
              loggedin ? (
                <UpdateTweet users={users} setUsers={setUsers} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
