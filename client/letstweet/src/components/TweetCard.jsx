import React from "react";

function TweetCard({ user: { username, tweets } }) {
  return (
    tweets &&
    tweets.map((tweet) => (
      <div className="tweet-card" key={tweet._id}>
        <p style={{ marginBottom: "1rem" }}>{tweet.text}</p>
        <p style={{ color: "#666" }}>Tweet By: {username}</p>
        <p style={{ color: "#666" }}>
          Date: {new Date(tweet.createdAt).toLocaleDateString()}
        </p>
      </div>
    ))
  );
}

export default TweetCard;