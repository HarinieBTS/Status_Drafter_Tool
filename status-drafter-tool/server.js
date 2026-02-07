// const express = require("express");
// const bodyParser = require("body-parser");
// const cors = require("cors");

// const statusRoutes = require("./routes/statusRoutes");

// const app = express();

// app.use(cors());
// app.use(bodyParser.urlencoded({ extended: true }));
// app.use(express.static("public"));
// app.use(express.json());

// app.use("/api", statusRoutes);

// app.listen(3000, () => {
//     console.log("Server running on http://localhost:3000");
// });


const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const statusRoutes = require("./routes/statusRoutes");

const app = express();

app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// Serve public files
app.use(express.static("public"));

// Serve views folder
app.use(express.static("views"));

app.use("/api", statusRoutes);

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
