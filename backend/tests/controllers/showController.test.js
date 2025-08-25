import showController from '../../src/controllers/showController.js';
import showService from '../../src/services/showService.js';

// We mock the entire service layer. This is the core of a controller unit test.
// It isolates the controller, so we are ONLY testing the controller's logic,
// not the service's logic.
jest.mock('../../src/services/showService.js');

// Helper function to create mock Express.js request and response objects.
// This saves us from rewriting the same setup code in every test.
const mockRequest = (params, body, query) => ({
  params: params || {},
  body: body || {},
  query: query || {},
});

const mockResponse = () => {
  const res = {};
  // We mock the functions that our controller uses: status(), json(), send().
  // Chaining .mockReturnValue(res) allows us to chain calls like res.status(200).json(...).
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  res.send = jest.fn().mockReturnValue(res);
  return res;
};

// This is the main test suite for our Show Controller.
describe('Show Controller - Unit Tests', () => {

  // This runs after each test to reset our mocks, ensuring tests are independent.
  afterEach(() => {
    jest.clearAllMocks();
  });

  // --- Test Suite for getAllShows ---
  describe('getAllShows', () => {
    it('should call showService.getAllShows with correct parameters and return shows', async () => {
      // Arrange: Set up the test
      const req = mockRequest({}, {}, { page: '2', limit: '5' });
      const res = mockResponse();
      const mockResult = { shows: [{ name: 'Test Show' }], totalPages: 1 };
      showService.getAllShows.mockResolvedValue(mockResult);

      // Act: Call the function we are testing
      await showController.getAllShows(req, res);

      // Assert: Check if the results are what we expect
      expect(showService.getAllShows).toHaveBeenCalledWith(2, 5);
      expect(res.json).toHaveBeenCalledWith(mockResult);
    });
  });

  // --- Test Suite for getShowById ---
  describe('getShowById', () => {
    it('should return a show with status 200 if found', async () => {
      const req = mockRequest({ id: 'someMongoId' });
      const res = mockResponse();
      const foundShow = { name: 'Found Show', _id: 'someMongoId' };
      showService.getShowById.mockResolvedValue(foundShow);

      await showController.getShowById(req, res);

      expect(showService.getShowById).toHaveBeenCalledWith('someMongoId');
      expect(res.json).toHaveBeenCalledWith(foundShow);
    });

    it('should return a 404 error if show is not found', async () => {
      const req = mockRequest({ id: 'nonExistentId' });
      const res = mockResponse();
      showService.getShowById.mockResolvedValue(null); // Simulate not finding the show

      await showController.getShowById(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ message: 'Show not found' });
    });
  });

  // --- Test Suite for createShow ---
  describe('createShow', () => {
    it('should create a show and return it with status 201', async () => {
      const req = mockRequest({}, { tvmazeId: 123 });
      const res = mockResponse();
      const newShow = { name: 'New Show', tvmazeId: 123 };
      showService.createShowFromTvmaze.mockResolvedValue(newShow);

      await showController.createShow(req, res);

      expect(showService.createShowFromTvmaze).toHaveBeenCalledWith(123);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(newShow);
    });

    it('should return a 400 error if tvmazeId is not provided', async () => {
      const req = mockRequest({}, {}); // Empty body
      const res = mockResponse();

      await showController.createShow(req, res);

      expect(showService.createShowFromTvmaze).not.toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ message: 'TVMaze ID (tvmazeId) is required.' });
    });
  });

  // --- Test Suite for updateShow ---
  describe('updateShow', () => {
    it('should update a show and return it with status 200', async () => {
      const req = mockRequest({ id: 'someId' }, { name: 'Updated Name' });
      const res = mockResponse();
      const updatedShow = { _id: 'someId', name: 'Updated Name' };
      showService.updateShow.mockResolvedValue(updatedShow);

      await showController.updateShow(req, res);

      expect(showService.updateShow).toHaveBeenCalledWith('someId', { name: 'Updated Name' });
      expect(res.json).toHaveBeenCalledWith(updatedShow);
    });
  });

  // --- Test Suite for deleteShow ---
  describe('deleteShow', () => {
    it('should delete a show and return status 204', async () => {
      const req = mockRequest({ id: 'someId' });
      const res = mockResponse();
      showService.deleteShow.mockResolvedValue(true); // Simulate successful deletion

      await showController.deleteShow(req, res);

      expect(showService.deleteShow).toHaveBeenCalledWith('someId');
      expect(res.status).toHaveBeenCalledWith(204);
      expect(res.send).toHaveBeenCalledTimes(1);
    });
  });

  // --- Test Suite for searchShows ---
  describe('searchShows', () => {
    it('should search for shows and return results', async () => {
      const req = mockRequest({}, {}, { query: 'test' });
      const res = mockResponse();
      const searchResults = [{ name: 'Test Result' }];
      showService.searchExternalShows.mockResolvedValue(searchResults);

      await showController.searchShows(req, res);

      expect(showService.searchExternalShows).toHaveBeenCalledWith('test');
      expect(res.json).toHaveBeenCalledWith(searchResults);
    });
  });
});