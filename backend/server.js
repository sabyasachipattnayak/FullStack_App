const express = require("express");
const cors = require("cors");
const publicRoute=require("./routes/public.routes");
const usersRoute = require("./routes/usersRoute.routes");
const authentication = require("./middlewares/authentication")

const app = express();
app.use(cors( {
    origin:"http://localhost:5173"
}));
app.use(express.json())

// Health check API
app.get("/health", (req, res) => {
    res.status(200).json({
        message: "Server is running successfully",
    });
});

//Routes
app.use("/v1",publicRoute)

app.use("/posts",authentication,usersRoute)

app.listen(8090, () => {
    console.log(`Server is running` );
});

