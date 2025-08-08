import React from 'react';
import { FaStar } from 'react-icons/fa';
import '../styles/App.css';

const numberFormat = (count) => {
  if (count >= 1000) {
    return (count / 1000).toFixed(1).replace('.0', '') + 'k';
  }
  return count.toString();
};

const RepoItem = ({ repo }) => {
  return (
    <div className="repo-item">
      <div className="repo-info">
        <h3>{repo.name}</h3>
        <p>{repo.description}</p>
        <div className="repo-author">
          <img src={repo.owner.avatar_url} alt="avatar" className="avatar" />
          <span className="username">@{repo.owner.login}</span>
        </div>
      </div>
      <div className="repo-stars">
        <FaStar style={{ color: 'black' }} />
        <span>{numberFormat(repo.stargazers_count)}</span>
      </div>
    </div>
  );
};

export default RepoItem;
