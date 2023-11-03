import React from 'react';
import Navbar from '@/components/Layout/Navbar';
import PageTitle from '@/components/Common/PageTitle';
import Footer from '@/components/Common/Footer';
import ChatBanner from '@/components/Common/ChatBanner';
import directus from '@/lib/directus';
import Link from 'next/link';

export default function Services({ post, src }) {
  const assetsUrl = process.env.NEXT_PUBLIC_ASSETS_URL;

  return (
    <>
      <Navbar />

      <PageTitle homeText='Home' pageTitle='Services' />

      <div className='services-area pt-100 pb-70'>
        <div className='container'>
          <div className='section-title '>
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
            {src.map((item) => (
              <div
                key={item.id}
                className='col-xl-12 col-lg-12 col-md-12 col-sm-12'
                data-aos='fade-up'
                data-aos-delay='100'
                data-aos-duration='1200'
                data-aos-once='true'
              >
                <div className='single-services-box border'>
                  <div className='d-flex align-items-center justify-content-center '>
                    <img
                      src={`${assetsUrl}/${item.serviceImage}`}
                      alt='Site logo'
                      width={160}
                      height='auto'
                    />
                    <h3>{item.serviceName}</h3>
                  </div>
                  <p
                    dangerouslySetInnerHTML={{
                      __html: item.serviceIntro,
                    }}
                  />

                  <div className='row '>
                    {item.serviceItem.map((po) => (
                      <div
                        className='col-sm-3 p-4'
                        key={po.serviceDescription_id.id}
                      >
                        <div className='card serviceItem'>
                          <div className='card-body'>
                            <Link
                              href={`services/service-details/${po.serviceDescription_id.slug}`}
                            >
                              <h6>{po.serviceDescription_id.Servicename}</h6>
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Link href={`services/${item.slug}`}>
                    <a className='default-btn'>
                      <span className='ri-arrow-right-s-line'></span>Learn More
                    </a>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ChatBanner />

      <Footer />
    </>
  );
}
export const getStaticProps = async () => {
  const res = await directus.items('serviceDescription').readByQuery({
    fields: [
      'slug',
      'serviceName',
      'Servicename',
      'serviceDetails',
      'serviceDesc',
      'id',
    ],
  });
  const service = await directus.items('ourServices').readByQuery({
    fields: [
      'serviceName',
      'serviceIntro',
      'slug',
      'serviceImage',
      'serviceItem.serviceDescription_id.Servicename',
      'serviceItem.serviceDescription_id.serviceDetails',
      'serviceItem.serviceDescription_id.serviceDesc',
      'serviceItem.serviceDescription_id.id',
      'serviceItem.serviceDescription_id.slug',
      'id',
    ],
  });
  return {
    props: {
      src: service.data,
      post: res.data,
    },
  };
};
