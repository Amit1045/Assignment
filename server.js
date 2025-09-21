import express from "express";
import bodyParser from "body-parser";
import AuthRoute from "./route/AuthRoute.js"
const app = express();
app.use(bodyParser.json());

const PORT = 3000;
// Calling using the /api route 
app.use("/",AuthRoute)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
