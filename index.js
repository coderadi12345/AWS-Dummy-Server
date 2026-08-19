import express from "express";

const PORT = 3000;

const app = express();

app.get("/", (req, res) => {
  res.send({
    "item_category":"Mobile Phone",
    "item_name":"Iphone 17 pro max",
    "item_price":"120000"
    
  });
});

app.listen(PORT, () => {
  console.log(`Server is listening at ${PORT}`);
});
