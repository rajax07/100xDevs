import express from "express";

const app = express();
app.use(express.json());

interface SignupInput {
  username: string;
  password: string;
}

app.post("/signup", (req, res) => {
  const body: SignupInput = req.body;


  //push to db

  res.json({
    message: "Signed up",
  });
});

app.listen(3000);
