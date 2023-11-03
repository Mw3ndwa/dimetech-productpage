import React from 'react';
import Link from 'next/link';
import { useQuery } from 'react-query';
import { getaboutusData } from '@/utils/about';

const AboutUs = () => {
  const assetUrl = process.env.NEXT_PUBLIC_ASSETS_URL;
  const { data: aboutUs, isSuccess } = useQuery(
    'aboutUs',
    async () => await getaboutusData()
  );
  const data = isSuccess && aboutUs[0].aboutExcerpt;
  console.log(aboutUs);
  return (
    <>
      <div className='about-area p-4'>
        <div className='container'>
          <div className='row align-items-center'>
            <div className='col-lg-6 col-md-12'>
              <div
                className='about-img'
                data-aos='fade-up'
                data-aos-duration='1000'
                data-aos-once='true'
              >
                <img
                  src={`${assetUrl}/${isSuccess && aboutUs[0].aboutImage.id}`}
                  alt='image'
                />
              </div>
            </div>
            <div className='col-lg-6 col-md-12'>
              <div className='about-content'>
                <span className='sub-title'>
                  {isSuccess && aboutUs[0].aboutTitle}
                </span>
                <h2>{isSuccess && aboutUs[0].aboutSubtitle}</h2>
                <p
                  dangerouslySetInnerHTML={{
                    __html: data,
                  }}
                />

                <Link href='/about-us'>
                  <a className='default-btn'>
                    <span className='ri-arrow-right-s-line'></span>More About Us
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutUs;
