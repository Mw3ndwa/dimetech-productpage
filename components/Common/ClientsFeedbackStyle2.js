import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper';
import { Autoplay } from 'swiper';
import { gettestimonailData } from '@/utils/Testimonials';
import { useQuery } from 'react-query';

const ClientsFeedbackStyle2 = () => {
  const assetsUrl = process.env.NEXT_PUBLIC_ASSETS_URL;
  const { data: Testimonials, isSuccess } = useQuery(
    'Testimonials',
    async () => await gettestimonailData()
  );

  return (
    <>
      <div className='feedback-area bg-gradient-image pt-100 pb-70'>
        <div className='container'>
          <div className='section-title'>
            <span className='sub-title'>CLIENT&apos;S FEEDBACK</span>
            <h2>What Our Client&apos;s Say</h2>
            <p>Don&apos;t take our word for it here is what they had to say</p>
          </div>

          <Swiper
            navigation={true}
            spaceBetween={30}
            autoplay={{
              delay: 6000,
              disableOnInteraction: true,
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              992: {
                slidesPerView: 3,
              },
            }}
            modules={[Navigation, Autoplay]}
            className='mySwiper feedback-slides'
          >
            {isSuccess &&
              Testimonials.map((testimonial) => (
                <SwiperSlide key={testimonial.id}>
                  <div className='single-feedback-box'>
                    <p
                      dangerouslySetInnerHTML={{
                        __html: testimonial.clientTestimonial,
                      }}
                    ></p>
                    <div className='client-info'>
                      <div className='d-flex align-items-center'>
                        <img
                          src={`${assetsUrl}/${testimonial.clientLogo.id}`}
                          alt='image'
                          style={{ objectFit: 'cover' }}
                        />
                        <div className='title'>
                          <h3>{testimonial.clientName}</h3>
                          <span>{testimonial.clientPosition}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
          </Swiper>
        </div>
      </div>
    </>
  );
};

export default ClientsFeedbackStyle2;
