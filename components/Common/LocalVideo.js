import React from 'react';

function LocalVideo() {
  return (
    <div
      className='local-video'
      style={{ maxWidth: '100%', overflow: 'hidden', height: '200' }}
    >
      <video
        autoPlay
        loop
        muted
        controls={false}
        style={{ width: '100%', height: '200' }}
      >
        <source src='video/dimetech-website.mp4' type='video/mp4' />
      </video>
    </div>
  );
}

export default LocalVideo;