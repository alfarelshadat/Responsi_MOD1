import { ItemModel } from "../models/itemModel.js";

export const ItemController = {
  async create(req, res) {
    try {
      const payload = req.body;
      if (!payload.customer_name) {
        return res.status(400).json({ error: "customer_name is required" });
      }
      const item = await ItemModel.create(payload);
      res.status(201).json(item);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async getAll(req, res) {
    try {
      const { status, q } = req.query;
      const items = await ItemModel.getAll({ status, q });
      res.json(items);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getById(req, res) {
    try {
      const item = await ItemModel.getById(req.params.id);
      res.json(item);
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  },

  async update(req, res) {
    try {
      const item = await ItemModel.update(req.params.id, req.body);
      res.json(item);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async remove(req, res) {
    try {
      await ItemModel.remove(req.params.id);
      res.json({ message: "Item deleted" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};
