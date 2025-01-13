import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function Navbar({ loggedin, setLoggedIn }) {
  return (
    <div className="navbar-container">
      <div className="logo">
        <h3>LetsTweet</h3>
      </div>
      <div className="links">
        <Link to="/" className="link-style">
          Home
        </Link>
        {!loggedin && (
          <>
            <Link to="/register" className="link-style">
              Register
            </Link>
            <Link to="/login" className="link-style">
              Login
            </Link>
          </>
        )}
        {loggedin && (
          <>
            <Link to="/add_tweet" className="link-style">
              Add Tweet
            </Link>
            <Link to="/manage_tweets" className="link-style">
              Manage Tweets
            </Link>
          </>
        )}
        {loggedin && (
          <Link
            to="/login"
            className="link-style"
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("username");
              setLoggedIn(false);
              toast.success("Logged out successfully");
            }}
          >
            Logout
          </Link>
        )}
      </div>
    </div>
  );
}

export default Navbar;
