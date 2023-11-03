import React from 'react';
import Link from 'next/link';
import { useQuery } from 'react-query';
import { getserviceData } from '@/utils/services';

const ServicesItem = () => {
  const assetsUrl = process.env.NEXT_PUBLIC_ASSETS_URL;
  const { data: ourServices, isSuccess } = useQuery(
    'ourServices',
    async () => await getserviceData()
  );
  return (
    <>
      <div className='services-area pt-100 pb-70'>
        <div className='container'>
          <div className='section-title'>
            <h2>
              Comprehensive, Advanced, Instinctive And Affordable Web Solutions
              Under One Roof
            </h2>
            <p>
              We are defined by what we do and how we do. Our focus is not just
              on creating a mark for ourselves but to provide a platform for our
              clients that help them connect with their potential targets, build
              on their value and create a successful scalable and growing
              business meeting their objectives and ROI goals. We are a
              full-scale digital agency that provides complete solutions for
              your entire web, mobile and digital marketing needs.
            </p>
          </div>
          <div className='row justify-content-center'>
            {isSuccess &&
              ourServices.map((item) => (
                <div
                  key={item.id}
                  className='col-xl-12 col-lg-12 col-md-12 col-sm-12'
                  data-aos='fade-up'
                  data-aos-delay='100'
                  data-aos-duration='1200'
                  data-aos-once='true'
                >
                  <div className='single-services-box border'>
                    <div className='d-flex align-items-center'>
                      <img
                        src={`${assetsUrl}/${item.serviceImage.id}`}
                        alt='Site logo'
                        width={160}
                        height='auto'
                      />
                      <h3>{item.serviceName}</h3>
                    </div>
                    <p>Desc</p>
                    <div className='row d-flex justify-content-center'>
                      <div className='col-sm-2'>
                        <div className='card'>
                          <div className='card-body'>
                            <Link href='#'>
                              <h5 className='card-title'>
                                Special title treatment
                              </h5>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <ul className='features-list'>
                      <li>
                        <span>
                          <i className='ri-checkbox-circle-fill'></i> Identity
                        </span>
                      </li>
                      <li>
                        <span>
                          <i className='ri-checkbox-circle-fill'></i> Voice
                        </span>
                      </li>
                      <li>
                        <span>
                          <i className='ri-checkbox-circle-fill'></i>{' '}
                          Positioning
                        </span>
                      </li>
                      <li>
                        <span>
                          <i className='ri-checkbox-circle-fill'></i> Competitor
                          Farm
                        </span>
                      </li>
                    </ul>
                    <Link href={'/service-details'}>
                      <a className='default-btn'>
                        <span className='ri-arrow-right-s-line'></span>Learn
                        More
                      </a>
                    </Link>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ServicesItem;
