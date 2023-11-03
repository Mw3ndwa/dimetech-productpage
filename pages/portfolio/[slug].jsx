import React from 'react';
import Navbar from '@/components/Layout/Navbar';
import PageTitle from '@/components/Common/PageTitle';
import Footer from '@/components/Common/Footer';
import directus from '@/lib/directus';

export default function CaseStudiesDetails({ cont }) {
  const assetsUrl = process.env.NEXT_PUBLIC_ASSETS_URL;

  return (
    <>
      <Navbar />

      <PageTitle homeText='Home' pageTitle={cont.portfolioTitle} />

      <div className='case-studies-details-area ptb-100'>
        <div className='container'>
          <div className='case-studies-details-header row align-items-center justify-content-center'>
            <div className='col-lg-6 col-md-12'>
              <div className='image'>
                <img src={`${assetsUrl}/${cont.portfolioImage}`} alt='image' />
              </div>
            </div>
            <div className='col-lg-6 col-md-12'>
              <div className='content'>
                <img src={`${assetsUrl}/${cont.companyFav}`} alt='image' />
                <h1>{cont.portfolioTitle}</h1>

                <ul className='meta'>
                  <li>
                    <i className='ri-folder-2-line'></i>
                    <span>TOOL</span>
                    {cont.tech}
                  </li>
                  <li>
                    <i className='ri-price-tag-3-line'></i>
                    <span>CATEGORY</span>
                    {cont.type}
                  </li>
                  <li>
                    <i className='ri-global-line'></i>
                    <span>LINK</span>
                    <a href={cont.link} target='_top'>
                      {cont.link}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className='case-studies-details-desc'>
            <div className='article-content'>
              <div className='row mb-40'>
                <div className='col-lg-5 col-md-12'>
                  <h2>
                    <span>THE CHALLENGE</span>
                  </h2>
                </div>
                <div className='col-lg-7 col-md-12'>
                  <div className='content'>
                    <h3>Goals of the project</h3>
                    <p>{cont.challenge}</p>
                  </div>
                </div>
              </div>
              <div className='row mb-40'>
                <div className='col-lg-5 col-md-12'>
                  <h2>
                    <span>THE SOLUTION</span>
                  </h2>
                </div>
                <div className='col-lg-7 col-md-12'>
                  <div className='content'>
                    <h3>What we came up with</h3>
                    <p dangerouslySetInnerHTML={{ __html: cont.solution }} />
                  </div>
                </div>
              </div>
              <div className='row mb-40'>
                <div className='col-lg-5 col-md-12'>
                  <h2>
                    <span>THE RESULT</span>
                  </h2>
                </div>
                <div className='col-lg-7 col-md-12'>
                  <div className='content'>
                    <h3>What the client got</h3>
                    <p>{cont.result}</p>
                    {/* <ul className='wp-block-gallery columns-3'>
                      <li className='blocks-gallery-item'>
                        <figure>
                          <img
                            src='/images/services/services1.jpg'
                            alt='image'
                          />
                        </figure>
                      </li>
                      <li className='blocks-gallery-item'>
                        <figure>
                          <img
                            src='/images/services/services2.jpg'
                            alt='image'
                          />
                        </figure>
                      </li>
                      <li className='blocks-gallery-item'>
                        <figure>
                          <img
                            src='/images/services/services3.jpg'
                            alt='image'
                          />
                        </figure>
                      </li>
                    </ul> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
export const getStaticProps = async ({ params }) => {
  const res = await directus.items('portfolio').readByQuery({
    filter: { slug: params.slug },
    fields: [
      'portfolioExcerpt',
      'portfolioCase',
      'portfolioTitle',
      'portfolio_id',
      'portfolioImage',
      'companyFav',
      'id',
      'slug',
      'solution',
      'challenge',
      'result',
      'link',
      'type',
      'tech',
    ],
  });

  return {
    props: {
      cont: res.data[0],
    },
  };
};

export const getStaticPaths = async () => {
  const res = await directus.items('portfolio').readByQuery({
    limit: -1,
    fields: ['slug'],
  });

  return {
    paths: res.data.map((cont) => ({
      params: {
        slug: cont.slug,
      },
    })),
    fallback: false,
  };
};
