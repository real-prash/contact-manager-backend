const express = require("express");
const dotenv = require("dotenv").config();
const connectDb = require("./config/dbConnection");

const app = express();

const port = process.env.PORT || 5000; // Fallback to 5000 if .env is missing

const errorHandler = require("./middleware/errorHandler");

connectDb();
// Middleware to parse JSON bodies (REQUIRED for POST and PUT requests)
app.use(express.json());

app.use("/api/contacts", require("./routes/contactroutes"));
app.use("/api/users", require("./routes/userRoutes"));

app.use(errorHandler);

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});