import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import SwiperCore, { Navigation, Pagination, Parallax, Autoplay } from 'swiper';
import Link from 'next/link';
import { useQuery } from 'react-query';
import { getsliderData } from '@/utils/slider';
import 'swiper/css';
import 'swiper/css/autoplay';

const HeroSlider = () => {
  const assetsUrl = process.env.NEXT_PUBLIC_ASSETS_URL;
  const { data: heroSlider, isSuccess } = useQuery(
    'heroSlider',
    async () => await getsliderData()
  );

  return (
    <>
      <div className='mySwiper home-slides '>
        <Swiper
          slidesPerView={1}
          navigation={true}
          speed={1000}
          autoplay={{
            delay: 3000,
          }}
          loop={true}
          pagination={true}
          modules={[Autoplay, Pagination, Navigation]}
        >
          {isSuccess &&
            heroSlider.map((slide) => (
              <SwiperSlide
                key={slide.id}
                className='container-fluid'
                style={{
                  backgroundImage: `url(${assetsUrl}/${slide.image.id})`,
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: 'cover',
                }}
              >
                <div className='banner-item py-5'>
                  <div className='container'>
                    <div className='row align-items-center'>
                      <div className='col-lg-6 col-md-12 py-5'>
                        <div className='home-content'>
                          <span className=' white'>{slide.subTitle}</span>
                          <h1 className='white'>{slide.title}</h1>
                          <Link href='/services'>
                            <a className='default-btn style-two'>
                              <span className='ri-arrow-right-s-line'></span>
                              {slide.btnText}
                            </a>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
        </Swiper>
      </div>
    </>
  );
};

export default HeroSlider;
