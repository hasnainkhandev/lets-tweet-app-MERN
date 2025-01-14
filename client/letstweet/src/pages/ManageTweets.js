import axios from "axios";
import React, { useEffect, useState } from "react";
import TweetCard from "../components/TweetCard";

function ManageTweets({ setUsers }) {
  const [userTweets, setUserTweets] = useState();
  useEffect(() => {
    const getUserTweets = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.post(
          "http://localhost:5000/manage_tweets",
          null,
          { headers: { "x-auth-token": token } }
        );
        if (response.status === 200) {
          setUserTweets(response.data);
        }
      } catch (e) {
        console.log(e);
      }
    };

    getUserTweets();
  }, []);
  return (
    <div className="tweets-container">
      <h3>Manage your tweets</h3>
      {userTweets ? (
        userTweets.tweets.length === 0 ? (
          <h3 className="jumbotron">No tweets so far</h3>
        ) : (
          <TweetCard
            user={userTweets}
            setUserTweets={setUserTweets}
            setUsers={setUsers}
            showUpdateDeleteBtns={true}
          />
        )
      ) : (
        <h3>Loading...</h3>
      )}
    </div>
  );
}

export default ManageTweets;
