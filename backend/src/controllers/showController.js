// Import the showService which handles all DB and external API operations
import showService from '../services/showService.js';

/**
 * Show Controller
 * Handles all incoming requests related to TV shows.
 */
const showController = {

   /**
   * @swagger
   * /shows/search:
   *   get:
   *     summary: Search for TV shows on the external TVMaze API
   *     tags: [Shows]
   *     parameters:
   *       - in: query
   *         name: query
   *         required: true
   *         description: The search term for the TV show.
   *         schema:
   *           type: string
   *     responses:
   *       '200':
   *         description: A list of shows matching the search query.
   */
  searchShows: async (req, res) => {
    try {
      const { query } = req.query;
      if (!query) {
        return res.status(400).json({ message: 'Search query is required.' });
      }
      const results = await showService.searchExternalShows(query);
      res.json(results);
    } catch (error) {
      res.status(500).json({ message: 'Error searching for shows', error: error.message });
    }
  },



  /**
   * @swagger
   * /shows:
   *   get:
   *     summary: Retrieve a paginated list of shows from the local database
   *     tags: [Shows]
   *     parameters:
   *       - in: query
   *         name: page
   *         schema:
   *           type: integer
   *           default: 1
   *         description: The page number to retrieve.
   *       - in: query
   *         name: limit
   *         schema:
   *           type: integer
   *           default: 10
   *         description: The number of items to retrieve per page.
   *     responses:
   *       '200':
   *         description: A paginated list of saved TV shows.
   *       '500':
   *         description: Server error.
   */
getAllShows: async (req, res) => {
    try {
      // Parse page and limit from the query string, providing default values
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      
      // Call the service with pagination parameters
      const result = await showService.getAllShows(page, limit);
      res.json(result);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching shows', error: error.message });
    }
  },

  /**
   * @swagger
   * /shows/{id}:
   *   get:
   *     summary: Get a single show by its local database ID
   *     tags: [Shows]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: The MongoDB ID of the show to retrieve.
   *         schema:
   *           type: string
   *     responses:
   *       '200':
   *         description: The requested show.
   *       '404':
   *         description: Show not found.
   */
  getShowById: async (req, res) => {
    try {
      const show = await showService.getShowById(req.params.id);
      if (show) {
        res.json(show);
      } else {
        res.status(404).json({ message: 'Show not found' });
      }
    } catch (error) {
      res.status(500).json({ message: 'Error fetching show', error: error.message });
    }
  },

  /**
   * @swagger
   * /shows:
   *   post:
   *     summary: Add a show to the local database using its TVMaze ID
   *     tags: [Shows]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               tvmazeId:
   *                 type: integer
   *                 description: The ID of the show from tvmaze.com.
   *                 example: 1
   *     responses:
   *       '201':
   *         description: Show created successfully.
   *       '400':
   *         description: Bad request (e.g., show already exists or tvmazeId is missing).
   */
  createShow: async (req, res) => {
    try {
      const { tvmazeId } = req.body;
      if (!tvmazeId) {
        return res.status(400).json({ message: 'TVMaze ID (tvmazeId) is required.' });
      }
      const newShow = await showService.createShowFromTvmaze(tvmazeId);
      res.status(201).json(newShow);
    } catch (error)
    {
      res.status(400).json({ message: 'Error creating show', error: error.message });
    }
  },

  /**
   * @swagger
   * /shows/{id}:
   *   put:
   *     summary: Update an existing show in the local database
   *     tags: [Shows]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: The MongoDB ID of the show to update.
   *         schema:
   *           type: string
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               name:
   *                 type: string
   *               rating:
   *                 type: number
   *     responses:
   *       '200':
   *         description: Show updated successfully.
   *       '404':
   *         description: Show not found.
   */
  updateShow: async (req, res) => {
    try {
      const updatedShow = await showService.updateShow(req.params.id, req.body);
      if (updatedShow) {
        res.json(updatedShow);
      } else {
        res.status(404).json({ message: 'Show not found' });
      }
    } catch (error) {
      res.status(400).json({ message: 'Error updating show', error: error.message });
    }
  },

  /**
   * @swagger
   * /shows/{id}:
   *   delete:
   *     summary: Delete a show from the local database
   *     tags: [Shows]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         description: The MongoDB ID of the show to delete.
   *         schema:
   *           type: string
   *     responses:
   *       '204':
   *         description: Show deleted successfully (No Content).
   *       '404':
   *         description: Show not found.
   */
  deleteShow: async (req, res) => {
    try {
      const result = await showService.deleteShow(req.params.id);
      if (result) {
        res.status(204).send();
      } else {
        res.status(404).json({ message: 'Show not found' });
      }
    } catch (error) {
      res.status(500).json({ message: 'Error deleting show', error: error.message });
    }
  },

 
};

// Export the controller to be used in routes
export default showController;