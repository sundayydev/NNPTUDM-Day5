var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

let userModel = require('../schemas/users');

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
