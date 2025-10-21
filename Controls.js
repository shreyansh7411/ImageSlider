import React, { useState } from 'react';

const Controls = ({ onDownload, onCopy, hasImages }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    await onCopy();
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000); // Reset after 2 seconds
  };

  return (
    <div className="controls">
      <button 
        className="action-btn download-btn" 
        onClick={onDownload}
        disabled={!hasImages}
        title="Download"
      >
        <i className="fa-solid fa-download"></i> Download
      </button>
      <button 
        className={`action-btn copy-btn ${isCopied ? 'copied' : ''}`}
        onClick={handleCopy}
        disabled={!hasImages}
        title={isCopied ? "Copied!" : "Copy"}
      >
        <i className={`fa-solid ${isCopied ? 'fa-check' : 'fa-copy'}`}></i> 
        {isCopied ? 'Copied!' : 'Copy'}
      </button>
    </div>
  );
};

export default Controls;