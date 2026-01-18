const {v4: uuidv4} = require("uuid");
const events = require("../data/events");
const sendEmail = require("../utils/sendEmail");

exports.createEvent = (req,res) => {
    const { title, date, time, description } = req.body;
    const event = {
        id: uuidv4(),
        title,
        date,
        time,
        description,
        organizerId: req.user.id,
        participants: []
    }
    events.push(event);
    res.status(201).json(event);
}

exports.getAllEvents = (req,res) => {
    res.json(events);
}

exports.updateEvent = (req,res) => {
    const event = events.find(ev => ev.id === req.params.id);
    if(!event){
        return res.status(404).json({ message: "Event not found" });
    }
    Object.assign(event, req.body)
    res.json(event);
}

exports.deleteEvent = (req,res) => {
    const eventIndex = events.findIndex(ev => ev.id === req.params.id);
    if(eventIndex === -1){
        return res.status(404).json({ message: "Event not found" });
    }
    events.splice(eventIndex, 1);
    res.json({ message: "Event deleted successfully" });
}

exports.registerForEvent = async (req,res) => {
    const event = events.find(ev => ev.id === req.params.id)

    if(!event){
        return res.status(404).json({ message: "Event not found" });
    }
    if(event.participants.includes(req.user.id)){
        return res.status(400).json({ message: "User already registered for this event" });
    }
    event.participants.push(req.user.id);
    await sendEmail(req.user.id, event.id)

    res.json({ message: "Registered for event successfully" });
}