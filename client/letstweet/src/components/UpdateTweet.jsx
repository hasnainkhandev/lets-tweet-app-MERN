import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

function UpdateTweet({ users, setUsers }) {
  const params = useParams();
  const navigate = useNavigate();
  const [updatedText, setUpdatedText] = useState();

  const [userTweet] = users.map((user) => {
    return user.tweets.find((tweet) => tweet._id === params.tweetId);
  });
  useEffect(() => {
    setUpdatedText(userTweet.text);
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const response = await axios.patch(
        `http://localhost:5000/manage_tweets/update/${params.tweetId}`,
        { tweetText: updatedText },
        { headers: { "x-auth-token": token } }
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
        toast.success("Tweet updated successfully");
        setUpdatedText("");
        navigate("/manage_tweets");
      }
    } catch (e) {
      toast.error("Failed to update");
      console.log(e);
    }
  };
  return (
    <form onSubmit={handleSubmit}>
      <div className="label-input">
        <label>Update your tweet here</label>
        <textarea
          rows="5"
          name="tweetText"
          placeholder="Tweet text goes here"
          value={updatedText}
          onChange={(e) => setUpdatedText(e.target.value)}
        ></textarea>
      </div>
      <button type="submit">Update Tweet</button>
    </form>
  );
}

export default UpdateTweet;
