import React from 'react';
import Link from 'next/link';

const CaseStudiesCard2 = () => {
  return (
    <>
      <div className='case-studies-area pt-100 pb-70'>
        <div className='container'>
          <div className='section-title'>
            <span className='sub-title'>OUR CASE STUDIES</span>
            <h2>We Get you Higher Revenues, Not just Higher Ranks</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          <div className='case-studies-list'>
            <div className='row justify-content-center'>
              {tabContent.details.map((slide) => (
                <div className='col-lg-6 col-md-6' key={slide.portfolio_id.id}>
                  <div className='single-case-studies-item bg-3D2F5D'>
                    <img
                      src={`${assetsUrl}/${slide.portfolio_id.porfolioImage.id}`}
                      alt='image'
                    />
                    <h3>
                      <Link href='case-studies-details'>
                        <a> {slide.portfolio_id.portfolioTitle}</a>
                      </Link>
                    </h3>
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore rts
                      magna rtt aliqua. Ut enim ad minim veniam, quis norud.
                    </p>
                    <Link href='case-studies-details'>
                      <a className='default-btn'>
                        <span className='ri-arrow-right-s-line'></span>Read More
                      </a>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CaseStudiesCard2;
