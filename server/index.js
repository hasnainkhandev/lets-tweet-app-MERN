require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

// Middlewares
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

mongoose
  .connect("mongodb://localhost:27017/letsTweet", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("successfully connected to mongodb"))
  .catch((err) => console.log(err));

const TweetSchema = mongoose.Schema({
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});
const UserSchema = mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  tweets: [TweetSchema],
});

const User = mongoose.model("User", UserSchema);

app.get("/", async (req, res) => {
  try {
    const users = await User.find({});
    return res.json(users);
  } catch (e) {
    return res.send(e);
  }
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log("server is running at port " + port));
