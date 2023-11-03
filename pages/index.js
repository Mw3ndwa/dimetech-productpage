import React from 'react';

import FunFacts from '@/components/Common/FunFacts';
import AboutUs from '@/components/Common/AboutUs';

import Navbar from '@/components/Layout/Navbar';
import Footer from '@/components/Common/Footer';
import HeroSlider from '@/components/Common/HeroSlider';
import LocalVideo from '@/components/Common/LocalVideo';
import ChatBanner from '@/components/Common/ChatBanner';
import Clients from '@/components/Common/Clients';
import Link from 'next/link';
import directus from '@/lib/directus';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper';
import { Navigation } from 'swiper';
import { NextSeo } from 'next-seo';

export default function Home({ posts, ourServices, tab }) {
  const assetsUrl = process.env.NEXT_PUBLIC_ASSETS_URL;
  return (
    <>
      <NextSeo
        title='Dimetech group | Digital solutions provider'
        description='Dimetech Group is a full-service digital and media content service provider based in Kenya.We combine creativity, technological trends, and strategic planning to help businesses flourish in this fast-paced digital era. With technological expertise and analytical know-how, our team of curious, creative, and technical experts provide support to help businesses in the digital transformation of their business models. Providing Custom, Dynamic & Robust Web Application Development Services in Kenya. We offer outstanding Web Design in Nairobi, Kenya.'
        keywords='Best web developers kenya | Web Experts in Nairobi | Digital marketing in Nairobi | Web Design Company in Kenya | Programatic ads in Nairobi'
        additionalMetaTags={[
          {
            property: 'dc:creator',
            content: 'Dimetech group',
          },
          {
            name: 'Description',
            content:
              'Dimetech group |Web Experts | Digital marketing in Nairobi | Web Design Company in Kenya | Programatic ads in Nairobi',
          },
          {
            httpEquiv: 'x-ua-compatible',
            content: 'IE=edge; chrome=1',
          },
        ]}
      />

      <Navbar />

      <LocalVideo />

      <div className='features-style-area pt-100 pb-70'>
        <div className='container'>
          <div className='section-title with-max-width'>
            <h2>Our services</h2>
            <p>We are good at what we love!</p>
          </div>
          <div className='row justify-content-center d-flex'>
            {ourServices.map((item) => (
              <div
                key={item.id}
                className='col-lg-4 col-sm-6 col-md-6'
                data-aos='fade-up'
                data-aos-delay='200'
                data-aos-duration='1200'
                data-aos-once='true'
              >
                <div className='single-features-card'>
                  <h3>{item.serviceName}</h3>
                  <div className='image'>
                    <img
                      src={`${assetsUrl}/${item.serviceImage}`}
                      alt={`${item.serviceName}-${item.id}`}
                      width={160}
                      height='auto'
                    />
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

      <AboutUs />

      <FunFacts className='m-4' />

      <div className='case-studies-area ptb-100'>
        <div className='container'>
          <div className='section-title'>
            <span className='sub-title'>OUR CASE STUDIES</span>
            <h2>Solved Challanges</h2>
          </div>

          <Swiper
            slidesPerView={1}
            navigation={true}
            spaceBetween={0}
            autoplay={{
              delay: 6000,
              disableOnInteraction: true,
            }}
            modules={[Autoplay, Navigation]}
            className='mySwiper case-studies-slides'
          >
            {tab.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className='single-case-studies-box'>
                  <div className='row align-items-center m-0'>
                    <div className='col-lg-6 col-md-12 p-0'>
                      <div className='content'>
                        <div className='logo'>
                          <img
                            src={`${assetsUrl}/${slide.companyFav}`}
                            alt={`${slide.companyFav}-${slide.id}`}
                            width={162}
                          />
                        </div>
                        <h3>
                          <Link href={`portfolio/${slide.slug}`}>
                            <a>{slide.portfolioTitle}</a>
                          </Link>
                        </h3>
                        <p>
                          {slide.portfolioExcerpt.length > 200
                            ? `${slide.portfolioExcerpt.substring(0, 200)}...`
                            : slide.portfolioExcerpt}
                        </p>
                        <ul className='features-list'>
                          <li>
                            <span>FRAMEWORK</span>
                            {slide.tech}
                          </li>
                          <li>
                            <span>CATEGORY</span>
                            {slide.type}
                          </li>
                          <li>
                            <span>WEB LINK</span>
                            <a href={slide.link}>{slide.link}</a>
                          </li>
                        </ul>
                        <Link href={`portfolio/${slide.slug}`}>
                          <a className='default-btn'>
                            <span className='ri-arrow-right-s-line'></span>View
                            More
                          </a>
                        </Link>
                      </div>
                    </div>
                    <div className='col-lg-6 col-md-12 p-0'>
                      <div className='image'>
                        <img
                          src={`${assetsUrl}/${slide.portfolioImage}`}
                          alt={`${slide.id}-${slide.portfolioTitle}`}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Shape Image */}
      </div>

      <Clients />

      <div className='blog-style-area pb-70'>
        <div className='container'>
          <div className='section-title with-max-width'>
            <h2>Latest News</h2>
            <p>Musings from the tech and digital space</p>
          </div>

          <div className='row justify-content-center'>
            {posts.map((blog) => (
              <div
                key={blog.id}
                className='col-lg-4 col-md-6'
                data-aos='fade-up'
                data-aos-delay='200'
                data-aos-duration='1200'
                data-aos-once='true'
              >
                <div className='blog-style-card'>
                  <div className='blog-image'>
                    <Link href={`blog/${blog.slug}`}>
                      <a>
                        <img
                          src={`${assetsUrl}/${blog.blogImage}`}
                          width={360}
                          height={220}
                          alt={`${blog.slug}-${blog.id}`}
                        />
                      </a>
                    </Link>
                  </div>
                  <div className='blog-content'>
                    <ul className='meta'>
                      <li>
                        By <a href='#'>{blog.user_created.first_name}</a>
                      </li>
                      <li>{blog.published}</li>
                    </ul>
                    <h3>
                      <Link href={`blog/${blog.slug}`}>
                        <a>{blog.blogTitle}</a>
                      </Link>
                    </h3>
                  </div>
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
  const res = await directus.items('blog').readByQuery({
    limit: 3,
    sort: ['-date_created'],
    filter: { status: { _eq: 'published' } },
    fields: [
      'blogTitle',
      'slug',
      'id',
      'blogImage',
      'blogExcerpt',
      'user_created.avatar',
      'user_created.first_name',
      'date_created',
      'published',
    ],
  });
  const service = await directus.items('ourServices').readByQuery({
    fields: [
      'serviceName',
      'slug',
      'serviceImage',
      'serviceItem.serviceDescription_id.Servicename',
      'serviceItem.serviceDescription_id.serviceDetails',
      'serviceItem.serviceDescription_id. serviceDesc',
      'id',
    ],
  });
  const port = await directus.items('portfolio').readByQuery({
    limit: -1,
    fields: [
      'portfolioExcerpt',
      'portfolioCase',
      'portfolioTitle',
      'portfolio_id',
      'portfolioImage',
      'companyFav',
      'id',
      'slug',
      'link',
      'type',
      'tech',
    ],
  });

  return {
    props: {
      ourServices: service.data,
      posts: res.data,
      tab: port.data,
    },
  };
};