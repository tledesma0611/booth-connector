// our little booth — tiny connector (signalling) server
// It only helps two browsers find each other. No video/photos pass through it.

const express = require("express");
const { ExpressPeerServer } = require("peer");

const app = express();
const port = process.env.PORT || 9000;

// a plain health page — visiting the address shows this, and the booth pings it to wake the server
app.get("/", (_req, res) => res.type("text").send("booth connector is up \u2665"));

const server = app.listen(port, () => console.log("booth connector listening on " + port));

// the matchmaking endpoint lives at /booth
const peerServer = ExpressPeerServer(server, { path: "/booth" });
app.use("/", peerServer);

peerServer.on("connection", (c) => console.log("peer joined:", c.getId()));
peerServer.on("disconnect", (c) => console.log("peer left:", c.getId()));
