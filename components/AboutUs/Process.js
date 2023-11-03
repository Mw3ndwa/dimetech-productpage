import React from 'react';

const Process = () => {
  return (
    <>
      <div className='process-area'>
        <div className='container'>
          <div className='section-title'>
            <span className='sub-title'>OUR PROCESS</span>
            <h2>How we get it done</h2>
          </div>
          <div className='process-inner'>
            <div className='row justify-content-center'>
              <div
                className='col-lg-4 col-md-6 col-sm-6'
                data-aos='fade-up'
                data-aos-delay='400'
                data-aos-duration='1200'
                data-aos-once='true'
              >
                <div className='single-process-box'>
                  <div className='icon'>
                    <img src='/images/icon/icon14.png' alt='image' />
                  </div>
                  <h3>Research</h3>
                  <p>
                    Data driven analysis on your company’s position, market, and
                    client’s needs.
                  </p>
                </div>
              </div>

              <div
                className='col-lg-4 col-md-6 col-sm-6'
                data-aos='fade-up'
                data-aos-delay='600'
                data-aos-duration='1200'
                data-aos-once='true'
              >
                <div className='single-process-box'>
                  <div className='icon'>
                    <img src='/images/icon/icon15.png' alt='image' />
                  </div>
                  <h3>Reflect</h3>
                  <p>
                    Visualise strategies to establish an action plan and
                    specific solutions.
                  </p>
                </div>
              </div>

              <div
                className='col-lg-4 col-md-6 col-sm-6'
                data-aos='fade-up'
                data-aos-delay='800'
                data-aos-duration='1200'
                data-aos-once='true'
              >
                <div className='single-process-box'>
                  <div className='icon'>
                    <img src='/images/icon/icon16.png' alt='image' />
                  </div>
                  <h3>Create</h3>
                  <p>
                    Apply relevant KPIs and defined milestones to ensure smooth
                    implementation and performance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Process;
