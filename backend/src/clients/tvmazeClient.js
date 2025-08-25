import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const apiClient = axios.create({
  baseURL: process.env.TVMAZE_BASE_URL,
});

export const searchShows = async (query) => {
  try {
    const response = await apiClient.get('/search/shows', { params: { q: query } });
    return response.data.map(({ show }) => ({
      id: show.id,
      name: show.name,
      premiered: show.premiered,
      image: show.image ? show.image.medium : null,
    }));
  } catch (error) {
    throw new Error('Failed to search for shows on TVMaze.');
  }
};

export const getShowDetails = async (showId) => {
  try {
    const response = await apiClient.get(`/shows/${showId}`);
    const show = response.data;
    return {
      name: show.name,
      tvmazeId: show.id,
      genres: show.genres,
      premiered: show.premiered,
      rating: show.rating ? show.rating.average : null,
      summary: show.summary ? show.summary.replace(/<[^>]*>?/gm, '') : '',
      image: show.image ? show.image.original : null,
    };
  } catch (error) {
    throw new Error('Failed to fetch show details from TVMaze.');
  }
};