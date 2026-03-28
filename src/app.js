const express = require("express");
const authRouter = require("./routes/auth.routes");
const cookieParser = require("cookie-parser");
const ticketRouter = require("./routes/ticket.routes");
const errorHandler = require("./middlewares/error.middleware");

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use("/api/tickets", ticketRouter);

app.use("/api/auth", authRouter);
app.use(errorHandler);

module.exports = app;
