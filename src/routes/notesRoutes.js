import { Router } from 'express';
import { getAllNotes, getNoteById, createNote } from '../controllers/notesController.js';

const router = Router();

router.get('/notes', getAllNotes);
router.get('/notes/:noteId', getNoteById);
router.post('/notes', createNote);
// router.get();
// router.get();
// router.get();

export default router;
