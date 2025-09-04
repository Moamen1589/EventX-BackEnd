const express = require('express');
const usersRouter = require('./routes/usersRoutes');
const CORS = require('cors');
require('dotenv').config();
const VerifyJWT = require('./MiddleWares/VerifyJWT');
const verifyOTP = require('./Controllers/OTP-Controller');
const EventsRouter = require('./routes/eventsRouter');
const qr = require('./Models/QrModel');
const WebSocket = require("ws");
const events = require('./Models/EventsModel');

const app = express();
app.use(CORS());
app.use(express.json());

app.use("/api", VerifyJWT);
app.use("/api/verify-code", verifyOTP);
app.use('/api/users', usersRouter);
app.use('/api/events', EventsRouter);

app.post("/qr-scanned", async (req, res) => {
  try {
    const { eventId, email } = req.body;
    if (!eventId) {
      return res.status(400).json({ message: " eventId is required" });
    }

    const findFromQr = await qr.findOne({ eventId: eventId });
    if (findFromQr) {
      return res.status(400).json({ message: " Payment QR already generated" });
    }

    await qr.create({
      eventId: eventId,
      email,
      scanned: false
    });

    const result = await qr.findOne({ eventId: eventId });

    res.json({ message: "✅ Payment QR created successfully", qr: result });
  } catch (err) {
    console.error("Error creating Payment QR:", err);
    res.status(500).json({ message: "❌ Server error" });
  }
});



const wss = new WebSocket.Server({ noServer: true });
let clients = [];

wss.on("connection", (ws) => {
  clients.push(ws);
  console.log("✅ Client connected");

  ws.on("close", () => {
    clients = clients.filter((client) => client !== ws);
    console.log("❌ Client disconnected");
  });
});

app.get("/qr-scanned", async (req, res) => {
  try {
    const { email, eventId } = req.query;

    if (!email) {
      return res.status(400).json({ message: " email is required" });
    }

    const checkEventStatus = await qr.findOne({ eventId: eventId, scanned: true });
    if (checkEventStatus) {
      clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify({ message: " This payment QR has already been scanned", status: "fail" }));
        }
      });
      return res.status(409).json({ message: " This payment QR has already been scanned" });
    }
    const findEvent = await events.findOne({ id: eventId })
    const result = await qr.findOneAndUpdate(
      { eventId: eventId },
      {
        $set: {
          scanned: true,
          scannedAt: new Date(),
        },
        $push: {
          events: findEvent
        }
      },
      { new: true }
    );

    clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({ message: "✅ Payment QR scanned successfully", result, status: "success" }));
      }
    });

    res.json({ message: "✅ Payment QR scanned successfully", result });
  } catch (err) {
    console.error("Error scanning payment QR:", err);
    res.status(500).json({ message: "❌ Server error" });
  }
});

app.get("/has-payment", async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({ message: "email is required" });
    }

    const result = await qr.find({ email: email, scanned: true });

    const allEvents = result.reduce((acc, qrItem) => {
      if (Array.isArray(qrItem.events)) {
        acc.push(...qrItem.events);
      }
      return acc;
    }, []);

    res.json({ data: allEvents });
  } catch (err) {
    console.error("Error fetching payment events:", err);
    res.status(500).json({ message: "❌ Server error" });
  }
});


app.all("*", (req, res) => {
  res.status(404).json({ message: "Resource not found" });
});

const server = app.listen(3001, () => {
  console.log("✅ Server is running on port 3001");
});

server.on("upgrade", (req, socket, head) => {
  wss.handleUpgrade(req, socket, head, (ws) => {
    wss.emit("connection", ws, req);
  });
});
