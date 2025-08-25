import express from 'express';
import showController from '../controllers/showController.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Shows
 *   description: TV show management
 */

// --- External API Route ---
router.get('/search', showController.searchShows);


// --- Local Database Routes ---
router.get('/', showController.getAllShows);
router.post('/', showController.createShow);

// The dynamic '/:id' route comes AFTER '/search'
router.get('/:id', showController.getShowById);
router.put('/:id', showController.updateShow);
router.delete('/:id', showController.deleteShow);

export default router;