var express = require('express');
var router = express.Router();
let roleModel = require('../schemas/roles');
let userModel = require('../schemas/users');

// 1) CRUD for Roles
// Get all
router.get('/', async function (req, res) {
    let data = await roleModel.find({ isDeleted: false });
    res.send(data);
});

// Get by ID
router.get('/:id', async function (req, res) {
    try {
        let result = await roleModel.findOne({ _id: req.params.id, isDeleted: false });
        if (result) {
            res.send(result);
        } else {
            res.status(404).send({ message: "Role NOT FOUND" });
        }
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

// Create
router.post('/', async function (req, res) {
    try {
        let newRole = new roleModel(req.body);
        await newRole.save();
        res.status(201).send(newRole);
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

// Update
router.put('/:id', async function (req, res) {
    try {
        let result = await roleModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.send(result);
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

// Soft Delete
router.delete('/:id', async function (req, res) {
    try {
        let result = await roleModel.findOne({ _id: req.params.id, isDeleted: false });
        if (result) {
            result.isDeleted = true;
            await result.save();
            res.send({ message: "Role soft deleted successfully", data: result });
        } else {
            res.status(404).send({ message: "Role NOT FOUND" });
        }
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

// 4) Get all users by role id: /roles/id/users
router.get('/:id/users', async function (req, res) {
    try {
        let roleId = req.params.id;
        let users = await userModel.find({ role: roleId, isDeleted: false }).populate('role');
        res.send(users);
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

module.exports = router;
