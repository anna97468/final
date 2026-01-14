const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

app.use(express.json());

// CORS configuration
app.use(cors({
  origin: "http://localhost:5174"
}));

require("./connection");

// Import MongoDB model
const BlogModel = require("./model/BlogModel");

// POST API – add data
app.post("/add", async (req, res) => {
  try {
    console.log(req.body);
    await new BlogModel(req.body).save();
    res.status(201).send({ message: "Employee added" });
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: "Error adding data" });
  }
});

// GET API – fetch data
app.get("/get", async (req, res) => {
  try {
    const data = await BlogModel.find();
    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: "Error fetching data" });
  }
});

app.listen(PORT, () => {
  console.log(`${PORT} is up and running`);
});
