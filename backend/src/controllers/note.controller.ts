import type { Request, Response, NextFunction } from "express";
import {
  getNotes,
  addNote,
  editNote,
  removeNote,
  getNoteById,
} from "../services/note.service.js";
import AppError from "../utils/app-error.js";

export const getAllNotes = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      throw new AppError("Authentication required!", 401);
    }

    const notes = await getNotes(userId);

    return res.status(200).json({
      status: "success",
      data: { notes },
    });
  } catch (error) {
    next(error);
  }
};

export const getNote = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      throw new AppError("Authentication required!", 401);
    }

    const noteId = Number(req.params.id);
    const note = await getNoteById(noteId, userId);

    return res.status(200).json({
      status: "success",
      data: { note },
    });
  } catch (error) {
    next(error);
  }
};

export const createNewNote = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      throw new AppError("Authentication required!", 401);
    }

    const body = req.body;

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      throw new AppError("Invalid request body!", 400);
    }

    const { title, content } = body;

    if (typeof title !== "string" || typeof content !== "string") {
      throw new AppError("Invalid request body!", 400);
    }

    const note = await addNote(title, content, userId);

    return res.status(201).json({
      status: "success",
      message: "Note created successfully!",
      data: { note },
    });
  } catch (error) {
    next(error);
  }
};

export const updateExistingNote = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      throw new AppError("Authentication required!", 401);
    }

    const noteId = Number(req.params.id);
    const body = req.body;

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      throw new AppError("Invalid request body!", 400);
    }

    const { title, content } = body;

    if (typeof title !== "string" || typeof content !== "string") {
      throw new AppError("Invalid request body!", 400);
    }

    const note = await editNote(noteId, title, content, userId);

    return res.status(200).json({
      status: "success",
      message: "Note updated successfully!",
      data: { note },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteExistingNote = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      throw new AppError("Authentication required!", 401);
    }

    const noteId = Number(req.params.id);

    await removeNote(noteId, userId);

    return res.status(200).json({
      status: "success",
      message: "Note deleted successfully!",
    });
  } catch (error) {
    next(error);
  }
};
