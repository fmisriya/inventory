const express = require('express');
const router = express.Router();
const item = require('../models/itemModel');

// post items
router.post('/items', async (req, res) => {
    const newItem = new item({
        name: req.body.name,
        price: req.body.price,
        quantity: req.body.quantity
    });

    try {
        const savedItem = await newItem.save();
        res.status(201).json(savedItem);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

//put items
router.put('/items/:id', async (req, res) => {
    try {
        const updatedItem = await item.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(updatedItem);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

//delete
router.delete('/items/:id', async (req, res) => {
    try {
        const deletedItem = await item.findByIdAndDelete(req.params.id);
        res.status(200).json(deletedItem);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
