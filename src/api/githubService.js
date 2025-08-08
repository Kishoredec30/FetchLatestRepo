// src/api/githubService.js
import axios from 'axios';

const BASE_URL = 'https://api.github.com/search/repositories';

export const fetchTrendingRepos = async (page = 1) => {
  const sinceDate = '2024-07-15'; // Replace dynamically if needed
  const url = `${BASE_URL}?q=created:>${sinceDate}&sort=stars&order=desc&page=${page}`;
  const response = await axios.get(url);
  return response.data.items;
};
