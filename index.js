import express from "express";

const PORT = 3000;

const app = express();

app.get("/ping", (req, res) => {
  res.send({
    "message":"pong",
    
  });
});

app.listen(PORT, () => {
  console.log(`Server is listening at ${PORT}`);
});
