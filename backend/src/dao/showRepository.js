import Show from '../models/showModel.js';

const showRepository = {
  /**
   * Finds a paginated list of shows.
   * @param {number} page - The page number to retrieve.
   * @param {number} limit - The number of items per page.
   * @returns {Promise<Object>} An object containing the shows and pagination metadata.
   */
  findAll: async (page = 1, limit = 10) => {
    // Calculate the number of documents to skip
    const skip = (page - 1) * limit;

    // Fetch the total number of documents and the paginated documents in parallel
    const [total, shows] = await Promise.all([
      Show.countDocuments(),
      Show.find().skip(skip).limit(limit)
    ]);
    
    // Return a structured object with all the necessary data
    return {
      shows,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  },

  findById: async (id) => Show.findById(id),

  create: async (showData) => {
    const show = new Show(showData);
    return await show.save();
  },

  update: async (id, showData) => Show.findByIdAndUpdate(id, showData, { new: true }),
  
  delete: async (id) => Show.findByIdAndDelete(id),
  
  findByTvmazeId: async (tvmazeId) => Show.findOne({ tvmazeId }),
};

export default showRepository;