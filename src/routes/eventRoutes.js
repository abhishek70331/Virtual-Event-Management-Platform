const express = require('express');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware')

const { 
    createEvent,
    getAllEvents,
    updateEvent,
    deleteEvent,
    registerForEvent
} = require('../controllers/eventController');

const router = express.Router();

router.get("/", getAllEvents);
router.post("/", auth, role("organizer"), createEvent);
router.put("/:id", auth, role("organizer"), updateEvent);
router.delete(":id", auth, role("organizer"), deleteEvent);
router.post("/:id/register", auth, registerForEvent);

module.exports = router;