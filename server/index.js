require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const bcryptjs = require("bcryptjs");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const auth = require("./middlewares/auth");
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

app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  if (username !== "" && password !== "") {
    try {
      const foundUser = await User.findOne({ username: username });
      if (foundUser)
        return res.status(400).send("User with that username already exists");

      const user = User({ username: username });
      const salt = await bcryptjs.genSalt(10);
      const hashedPassword = await bcryptjs.hash(password, salt);
      user.password = hashedPassword;
      await user.save();
      return res.status(201).json(user);
    } catch (e) {
      return res.send(e);
    }
  }
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username: username });
    if (user) {
      const comparePassword = await bcryptjs.compare(password, user.password);
      if (comparePassword) {
        const payload = { _id: user._id, username: user.username };
        const token = jwt.sign(payload, process.env.SECRET_KEY);
        return res
          .header("x-auth-token", token)
          .json({ token: token, username: user.username });
      } else {
        return res.status(400).send("Failed to authenticate");
      }
    } else {
      return res.status(404).send("user not found");
    }
  } catch (e) {
    return res.send(e);
  }
});

app.post("/add_tweet", auth, async (req, res) => {
  const id = req.user._id;
  const { tweetText } = req.body;
  try {
    if (tweetText.length > 0) {
      const user = await User.findByIdAndUpdate(
        id,
        {
          $push: { tweets: { text: tweetText } },
        },
        { new: true }
      );
      return res.status(201).json(user);
    }
  } catch (e) {
    return res.send(e);
  }
});
app.post("/manage_tweets", auth, async (req, res) => {
  const id = req.user._id;
  try {
    const user = await User.findOne({ _id: id });
    return res.status(200).json(user);
  } catch (e) {
    return res.send(e);
  }
});

app.delete("/manage_tweets/delete/:tweetId", auth, async (req, res) => {
  const id = req.user._id;
  const { tweetId } = req.params;

  try {
    const user = await User.findById(id);
    if (!user) return res.status(400).send("Cannot find the user");
    const tweet = user.tweets.id(tweetId);
    if (tweet) {
      console.log(tweet);
      user.tweets.remove(tweet);
      await user.save();
      console.log(user);
      return res.status(200).json(user);
    }
  } catch (e) {
    return res.send(e);
  }
});
app.patch("/manage_tweets/update/:tweetId", auth, async (req, res) => {
  console.log("GOT A REQUEST");
  const id = req.user._id;
  const { tweetId } = req.params;
  try {
    const user = await User.findById(id);
    const tweet = user.tweets.find((tweet) => (tweet._id = tweetId));
    tweet.text = req.body.tweetText;
    await user.save();
    return res.status(200).json(user);
  } catch (e) {
    return res.send(e);
  }
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log("server is running at port " + port));
