import express from "express";
import { ItemController } from "../controllers/itemController.js";

const router = express.Router();

router.post("/", ItemController.create);
router.get("/", ItemController.getAll);       // support ?status=Selesai and ?q=search
router.get("/:id", ItemController.getById);
router.put("/:id", ItemController.update);
router.delete("/:id", ItemController.remove);

export default router;
