import React from 'react';

const ScoreLoader = () => {
  return (
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-qie-blue mx-auto mb-4"></div>
      <p className="mb-2">Analyzing wallet history…</p>
      <p className="mb-2">Generating AI Trust Score…</p>
      <p className="text-gray-400">...</p>
    </div>
  );
};

export default ScoreLoader;
