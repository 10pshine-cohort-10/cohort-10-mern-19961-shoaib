import { Router } from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import {
  getAllNotes,
  getNote,
  createNewNote,
  updateExistingNote,
  deleteExistingNote,
} from "../controllers/note.controller.js";

const router = Router();

router.use(authMiddleware);

router.get("/", getAllNotes);
router.get("/:id", getNote);
router.post("/", createNewNote);
router.put("/:id", updateExistingNote);
router.delete("/:id", deleteExistingNote);

export default router;
