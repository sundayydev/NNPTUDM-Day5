var express = require('express');
var router = express.Router();
let userModel = require('../schemas/users');

// 1) CRUD for Users
// Get all
router.get('/', async function (req, res) {
    let data = await userModel.find({ isDeleted: false }).populate('role');
    res.send(data);
});

// Get by ID
router.get('/:id', async function (req, res) {
    try {
        let result = await userModel.findOne({ _id: req.params.id, isDeleted: false }).populate('role');
        if (result) {
            res.send(result);
        } else {
            res.status(404).send({ message: "User NOT FOUND" });
        }
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

// Create
router.post('/', async function (req, res) {
    try {
        let newUser = new userModel(req.body);
        await newUser.save();
        res.status(201).send(newUser);
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

// Update
router.put('/:id', async function (req, res) {
    try {
        let result = await userModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.send(result);
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

// Soft Delete
router.delete('/:id', async function (req, res) {
    try {
        let result = await userModel.findOne({ _id: req.params.id, isDeleted: false });
        if (result) {
            result.isDeleted = true;
            await result.save();
            res.send({ message: "User soft deleted successfully", data: result });
        } else {
            res.status(404).send({ message: "User NOT FOUND" });
        }
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

// 2) POST /enable: email, username -> status = true
router.post('/enable', async function (req, res) {
    try {
        const { email, username } = req.body;
        let user = await userModel.findOne({ email, username, isDeleted: false });
        if (user) {
            user.status = true;
            await user.save();
            res.send({ message: "User enabled", data: user });
        } else {
            res.status(404).send({ message: "User not found or information incorrect" });
        }
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

// 3) POST /disable: email, username -> status = false
router.post('/disable', async function (req, res) {
    try {
        const { email, username } = req.body;
        let user = await userModel.findOne({ email, username, isDeleted: false });
        if (user) {
            user.status = false;
            await user.save();
            res.send({ message: "User disabled", data: user });
        } else {
            res.status(404).send({ message: "User not found or information incorrect" });
        }
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

module.exports = router;
