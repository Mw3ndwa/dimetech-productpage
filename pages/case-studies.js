import React from 'react';
import Navbar from '@/components/Layout/Navbar';
import PageTitle from '@/components/Common/PageTitle';
import CaseStudiesCard2 from '@/components/CaseStudies/CaseStudiesCard2';
import GetStarted from '@/components/Common/GetStarted';
import Footer from '@/components/Common/Footer';
import directus from '@/lib/directus';
import Link from 'next/link';
import assetsUrl from '@/utils/assetUrl';
import ChatBanner from '@/components/Common/ChatBanner';

export default function CaseStudies2({ tabContent }) {
  return (
    <>
      <Navbar />

      <PageTitle homeText='Home' pageTitle='Case Studies' />

      <div className='case-studies-area pt-100 pb-70'>
        <div className='container'>
          <div className='section-title'>
            <span className='sub-title'>OUR CASE STUDIES</span>
            <h2>They trusted us we delivered</h2>
            <p>Quality assured</p>
          </div>

          <div className='case-studies-list'>
            <div className='row justify-content-center'>
              {tabContent.map((slide) => (
                <div className='col-lg-6 col-md-6' key={slide.id}>
                  <div className='single-case-studies-item bg-3D2F5D'>
                    <img
                      src={`${assetsUrl}/${slide.portfolioImage}`}
                      alt='image'
                    />
                    <h3>
                      <Link href='case-studies-details'>
                        <a> {slide.portfolioTitle}</a>
                      </Link>
                    </h3>
                    <p>
                      {slide.portfolioExcerpt.length > 200
                        ? `${slide.portfolioExcerpt.substring(0, 200)}...`
                        : slide.portfolioExcerpt}
                    </p>

                    <Link href={`portfolio/${slide.slug}`}>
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
      <ChatBanner />
      <Footer />
    </>
  );
}

export const getStaticProps = async () => {
  const res = await directus.items('portfolio').readByQuery({
    limit: -1,
    fields: [
      'portfolioExcerpt',
      'portfolioCase',
      'portfolioTitle',
      'portfolio_id',
      'portfolioImage',
      'companyFav.id',
      'id',
      'slug',
      'tech',
      'link',
    ],
  });

  return {
    props: {
      tabContent: res.data,
    },
  };
};
