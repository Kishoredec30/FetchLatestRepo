// src/ui/RepoList.jsx
import React, { useEffect, useState, useRef, useCallback } from 'react';
import { fetchTrendingRepos } from '../api/githubService';
import RepoItem from './RepoItem';
import '../styles/App.css';

const RepoList = () => {
  const [repos, setRepos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const observer = useRef();

  const loadRepos = async () => {
    setLoading(true);
    const newRepos = await fetchTrendingRepos(page);
    setRepos(prev => [...prev, ...newRepos]);
    setLoading(false);
  };

  useEffect(() => {
    loadRepos();
  }, [page]);

  const lastRepoRef = useCallback(
    node => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) setPage(prev => prev + 1);
      });
      if (node) observer.current.observe(node);
    },
    [loading]
  );

  return (
    <div className="repo-list">
      {repos.map((repo, index) => (
        <div ref={index === repos.length - 1 ? lastRepoRef : null} key={repo.id}>
          <RepoItem repo={repo} />
        </div>
      ))}
      {loading && <p className="loading">Loading...</p>}
    </div>
  );
};

export default RepoList;
