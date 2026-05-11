const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();

app.use(express.json());

// routes
app.use("/api/authors", require("./routes/author.routes"));
app.use("/api/books", require("./routes/book.routes"));
app.use("/api/students", require("./routes/student.routes"));
app.use("/api/attendants", require("./routes/attendant.routes"));

// connect database
connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});