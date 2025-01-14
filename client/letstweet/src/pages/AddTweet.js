import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function AddTweet({ setUsers }) {
  const navigate = useNavigate();
  const [tweetText, setTweetText] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    try {
      if (tweetText.length <= 0)
        return toast.error("Tweet text cannot be left blanked");

      const response = await axios.post(
        "http://localhost:5000/add_tweet",
        { tweetText: tweetText.trim() },
        {
          headers: { "x-auth-token": token },
        }
      );
      if (response.status === 201) {
        setUsers((prevState) => {
          if (prevState.length === 0) {
            return [...prevState, response.data];
          } else {
            return prevState.map((user) => {
              if (user._id === response.data._id) {
                user = response.data;
              }
              return user;
            });
          }
        });
        toast.success("Tweet added successfully");
        navigate("/");
      }
      setTweetText("");
    } catch (e) {
      toast.error("Failed to add the tweet");
      console.log(e);
    }
  };
  return (
    <form method="POST" onSubmit={handleSubmit}>
      <div className="label-input">
        <label>Add your tweet here</label>
        <textarea
          rows="5"
          name="tweetText"
          placeholder="Tweet text goes here"
          value={tweetText}
          onChange={(e) => setTweetText(e.target.value)}
        ></textarea>
      </div>
      <button type="submit">Post Tweet</button>
    </form>
  );
}

export default AddTweet;
