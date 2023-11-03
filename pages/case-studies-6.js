import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Layout/Navbar';
import PageTitle from '@/components/Common/PageTitle';
import Footer from '@/components/Common/Footer';
import directus from '@/lib/directus';
import assetsUrl from '@/utils/assetUrl';

import { Swiper, SwiperSlide } from 'swiper/react';

export default function CaseStudies({ linkTabs, tabContent }) {
  console.log(tabContent);
  const [loadSwiper, setLoadSwiper] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setLoadSwiper(true);
    }, 0);
  }, []);
  return (
    <>
      <Navbar />

      <section className='projects section-padding style-13 overflow-hidden'>
        <div className='container'>
          <div className='section-head text-center mb-40 style-13'>
            <h6> portfolio </h6>
            <h2> Our Case & Projects </h2>
          </div>
          <div className='links-tabs'>
            <ul
              className='nav nav-pills mb-40 justify-content-center'
              id='pills-tab'
              role='tablist'
            >
              {linkTabs.map((link) => (
                <li className='nav-item' role='presentation' key={link.id}>
                  <button
                    className={`nav-link ${
                      link.tab === 'prj1' ? 'active' : ''
                    }`}
                    id={`pills-${link.tab}-tab`}
                    data-bs-toggle='pill'
                    data-bs-target={`#pills-${link.tab}`}
                    type='button'
                    role='tab'
                    aria-controls={link.control}
                    aria-selected={link.tab === 'prj1' ? 'true' : 'false'}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className='' id='pills-tabContent'>
            {tabContent.map((cont, idx) => (
              <div
                className={`tab-pane  ${idx === 1 ? 'show active' : ''}`}
                id={`pills-${cont.cat[0].projectCategory_id.tab}`}
                role='tabpanel'
                aria-labelledby={`pills-${cont.cat[0].projectCategory_id.tab}-tab`}
                key={idx}
              >
                <div className='projects-slider13'>
                  {loadSwiper && (
                    <Swiper
                      className='swiper-container overflow-visible'
                      spaceBetween={30}
                      observer={true}
                      observeParents={true}
                      speed={1000}
                      autoplay={{
                        delay: 5000,
                      }}
                      loop={false}
                      pagination={false}
                      navigation={false}
                      breakpoints={{
                        0: {
                          slidesPerView: 1,
                        },
                        480: {
                          slidesPerView: 1,
                        },
                        787: {
                          slidesPerView: 2,
                        },
                        991: {
                          slidesPerView: 2,
                        },
                        1200: {
                          slidesPerView: 2,
                        },
                      }}
                    >
                      {cont.details.map((slide) => (
                        <SwiperSlide key={slide.portfolio_id.id}>
                          <div className='project-card'>
                            <a href='#' className='img img-cover'>
                              <img
                                src={`${assetsUrl}/${slide.portfolio_id.porfolioImage.id}`}
                                alt=''
                              />
                              <div className='info'>
                                <div className='row align-items-center'>
                                  <div className='col-8'>
                                    <div className='inf'>
                                      <p>
                                        {' '}
                                        {slide.portfolio_id.portfolioTitle}{' '}
                                      </p>
                                      <h6>
                                        {' '}
                                        {slide.portfolio_id.portfolioTitle}{' '}
                                      </h6>
                                    </div>
                                  </div>
                                  <div className='col-4'>
                                    <div className='logo'>
                                      <img
                                        src={`${assetsUrl}/${slide.portfolio_id.companyFav.id}`}
                                        alt=''
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </a>
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
export const getStaticProps = async () => {
  const res = await directus.items('projects').readByQuery({
    limit: -1,
    fields: [
      'details.portfolio_id.portfolioExcerpt',
      'details.portfolio_id.portfolioCase',
      'details.portfolio_id.portfolioTitle',
      'details.portfolio_id.portfolio_id',
      'details.portfolio_id.porfolioImage.id',
      'details.portfolio_id.companyFav.id',
      'details.portfolio_id.id',
      'id',
      'cat.projectCategory_id.tab',
    ],
  });
  const cat = await directus.items('projectCategory').readByQuery({
    limit: -1,
    fields: ['tab', 'control', 'name', 'id'],
  });

  return {
    props: {
      tabContent: res.data,
      linkTabs: cat.data,
    },
  };
};
