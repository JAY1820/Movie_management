import showService from '../../src/services/showService';
import showRepository from '../../src/dao/showRepository';
import { getShowDetails } from '../../src/clients/tvmazeClient';

// Mock the modules
jest.mock('../../src/dao/showRepository');
jest.mock('../../src/clients/tvmazeClient');

describe('Show Service', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('createShowFromTvmaze', () => {
    it('should fetch details and create a show if it does not exist', async () => {
      const tvmazeId = 1;
      const mockShowDetails = { name: 'Under the Dome', tvmazeId: 1 };
      
      showRepository.findByTvmazeId.mockResolvedValue(null);
      getShowDetails.mockResolvedValue(mockShowDetails);
      showRepository.create.mockResolvedValue({ _id: 'mongoId123', ...mockShowDetails });

      const result = await showService.createShowFromTvmaze(tvmazeId);

      expect(showRepository.findByTvmazeId).toHaveBeenCalledWith(tvmazeId);
      expect(getShowDetails).toHaveBeenCalledWith(tvmazeId);
      expect(showRepository.create).toHaveBeenCalledWith(mockShowDetails);
      expect(result.name).toBe('Under the Dome');
    });

    it('should throw an error if the show already exists', async () => {
      const tvmazeId = 1;
      const existingShow = { name: 'Under the Dome', tvmazeId: 1 };
      
      showRepository.findByTvmazeId.mockResolvedValue(existingShow);

      await expect(showService.createShowFromTvmaze(tvmazeId)).rejects.toThrow(
        'This show already exists in the database.'
      );

      expect(getShowDetails).not.toHaveBeenCalled();
      expect(showRepository.create).not.toHaveBeenCalled();
    });
  });
});