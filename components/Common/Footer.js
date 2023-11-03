import Link from 'next/link';
import { useQuery } from 'react-query';
import { getsettingsData } from '@/utils/globals';

const Footer = () => {
  const assetsUrl = process.env.NEXT_PUBLIC_ASSETS_URL;
  const { data: generalSettings, isSuccess } = useQuery(
    'generalSettings',
    async () => await getsettingsData()
  );
  let newDate = new Date();
  let year = newDate.getFullYear();
  return (
    <footer className='style-2 pt-80 pb-60 bg-darkBlue border-top brd-light text-white'>
      <div className='container'>
        <div className='row align-items-center'>
          <div className='col-lg-3 col-sm-6'>
            <div className='foot_logo'>
              <img
                src={`${assetsUrl}/${isSuccess && generalSettings[0].Logo.id}`}
                alt='Site logo'
                width={160}
                height='auto'
              />
            </div>
          </div>
          <div className='col-lg-6'>
            <div className='foot_links text-uppercase text-center small'>
              <Link href='/'>
                <a className='mx-4'>Home</a>
              </Link>
              <Link href='about-us/'>
                <a className='mx-4'>about</a>
              </Link>
              <Link href='/services/'>
                <a className='mx-4'>services</a>
              </Link>
              <Link href='/case-studies/'>
                <a className='mx-4'>portfolio</a>
              </Link>
              <Link href='/blog'>
                <a className='mx-4'>Blog</a>
              </Link>
            </div>
          </div>
          <div className='col-lg-3 col-sm-6 text-end'>
            <ul className='top-header-black-social-links'>
              <li>
                <a
                  href={isSuccess && generalSettings[0].facebook}
                  rel='noreferrer'
                >
                  <i className='ri-facebook-fill'></i>
                </a>
              </li>
              <li>
                <a
                  href={isSuccess && generalSettings[0].linkedIn}
                  rel='noreferrer'
                >
                  <i className='ri-linkedin-fill'></i>
                </a>
              </li>
              <li>
                <a
                  href={isSuccess && generalSettings[0].instagram}
                  rel='noreferrer'
                >
                  <i className='ri-instagram-line'></i>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className='text-center mt-30'>
          <div className='small'>
            <span className='op-6'>
              ©2016-{year} {isSuccess && generalSettings[0].siteTitle}. All
              Rights Reserved.{' '}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
