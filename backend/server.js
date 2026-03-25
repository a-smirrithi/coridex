const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const admin = require("firebase-admin");

// 🔥 Paste your Firebase service key file here
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://coridex-75b7c-default-rtdb.firebaseio.com/"
});

const db = admin.database();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// store logs
let logs = [];

// POST API (ESP32 will hit this)
app.post("/bus-data", (req, res) => {
  const data = req.body;

  if (!data.bus_id) {
    return res.status(400).send("Invalid data");
  }

  db.ref("buses/" + data.bus_id).set(data);

  logs.unshift({
    time: new Date().toLocaleTimeString(),
    data: data
  });

  logs = logs.slice(0, 10);

  console.log("Received:", data);

  res.send({ status: "success" });
});

// GET buses
app.get("/buses", async (req, res) => {
  const snapshot = await db.ref("buses").once("value");
  res.send(snapshot.val());
});

// GET logs
app.get("/logs", (req, res) => {
  res.send(logs);
});

app.listen(3000, () => console.log("Server running on port 3000"));