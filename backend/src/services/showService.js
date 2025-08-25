import showRepository from '../dao/showRepository.js';
import { getShowDetails, searchShows } from '../clients/tvmazeClient.js';

const showService = {
  // Pass pagination parameters to the repository
  getAllShows: async (page, limit) => showRepository.findAll(page, limit),

  getShowById: async (id) => showRepository.findById(id),
  
  updateShow: async (id, showData) => showRepository.update(id, showData),
  
  deleteShow: async (id) => showRepository.delete(id),
  
  createShowFromTvmaze: async (tvmazeId) => {
    const existingShow = await showRepository.findByTvmazeId(tvmazeId);
    if (existingShow) {
      throw new Error('This show already exists in the database.');
    }
    const showDetails = await getShowDetails(tvmazeId);
    return await showRepository.create(showDetails);
  },

  searchExternalShows: async (query) => searchShows(query),
};

export default showService;