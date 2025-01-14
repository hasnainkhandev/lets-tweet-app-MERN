import React from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function TweetCard({
  user: { username, tweets },
  showUpdateDeleteBtns,
  setUserTweets,
  setUsers,
}) {
  const navigate = useNavigate();
  const handleDelete = async (e) => {
    if (window.confirm("Are you sure you want to delete this tweet?")) {
      const token = localStorage.getItem("token");
      try {
        const tweetId = e.target.getAttribute("data-tweet-id");
        const response = await axios.delete(
          `http://localhost:5000/manage_tweets/delete/${tweetId}`,
          {
            headers: { "x-auth-token": token },
          }
        );
        if (response.status === 200) {
          setUsers((prevState) => {
            return prevState.map((user) => {
              if (user._id === response.data._id) {
                user = response.data;
                return user;
              }
              return user;
            });
          });
          setUserTweets(response.data);

          toast.success("Tweet deleted successfully");
        }
      } catch (e) {
        console.log(e);
      }
    }
  };
  return (
    tweets &&
    tweets.map((tweet) => (
      <div className="tweet-card" key={tweet._id}>
        <p style={{ marginBottom: "1rem" }}>{tweet.text}</p>
        <p style={{ color: "#666" }}>Tweet By: {username}</p>
        <p style={{ color: "#666" }}>
          Date: {new Date(tweet.createdAt).toLocaleDateString()}
        </p>
        {showUpdateDeleteBtns && (
          <div className="update-delete-btns">
            <button
              onClick={() => navigate(`/manage_tweets/update/${tweet._id}`)}
            >
              Update
            </button>
            <button onClick={handleDelete} data-tweet-id={tweet._id}>
              Delete
            </button>
          </div>
        )}
      </div>
    ))
  );
}

export default TweetCard;
