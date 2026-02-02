const express = require("express");
const Message = require("../models/Message");

const router = express.Router();

// Récupérer messages d'une salle
router.get("/:room/messages", async (req, res) => {
    try {
        const messages = await Message.find({ room: req.params.room });
        res.json(messages);
    } catch (err) {
        res.status(500).send("Erreur serveur");
    }
});

module.exports = router;
