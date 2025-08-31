const express =  require("express");

const app = express();

const dotenv = require("dotenv")
dotenv.config();
const PORT = process.env.PORT;

//test route
app.get("/", (req, res) => {
    res.send("app is running");
});


app.listen(PORT || 9000 , () => {
    console.log(`server listening on port ${PORT}`);
});