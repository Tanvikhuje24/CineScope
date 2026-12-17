
import React from "react";
import "./MovieSkeleton.css";

const MovieSkeleton = () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton-poster"></div>
      <div className="skeleton-title"></div>
      <div className="skeleton-rating"></div>
      <div className="skeleton-text"></div>
    </div>
  );
};

export default MovieSkeleton;
