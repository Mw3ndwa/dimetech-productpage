import React, { useEffect, useState } from 'react';
import Link from '@/utils/ActiveLink';
import { getsettingsData } from '@/utils/globals';
import { useQuery } from 'react-query';
import TopHeader from '../Common/TopHeader';

const Navbar = () => {
  const assetsUrl = process.env.NEXT_PUBLIC_ASSETS_URL;
  const { data: generalSettings, isSuccess } = useQuery(
    'generalSettings',
    async () => await getsettingsData()
  );

  const [menu, setMenu] = useState(true);
  const toggleNavbar = () => {
    setMenu(!menu);
  };
  useEffect(() => {
    let elementId = document.getElementById('navbar');
    document.addEventListener('scroll', () => {
      if (window.scrollY > 170) {
        elementId.classList.add('is-sticky');
      } else {
        elementId.classList.remove('is-sticky');
      }
    });
  });

  const classOne = menu
    ? 'collapse navbar-collapse mean-menu'
    : 'collapse navbar-collapse show';
  const classTwo = menu
    ? 'navbar-toggler navbar-toggler-right collapsed'
    : 'navbar-toggler navbar-toggler-right';

  return (
    <>
      <TopHeader />
      <div
        id='navbar'
        className='navbar-area navbar-area-with-position-relative'
      >
        <nav className='navbar navbar-expand-md navbar-light'>
          <div className='container-fluid'>
            <Link href='/'>
              <a className='navbar-brand'>
                <img
                  src={`${assetsUrl}/${
                    isSuccess && generalSettings[0].Logo.id
                  }`}
                  alt='Site logo'
                  width={160}
                  height='auto'
                />
              </a>
            </Link>

            <button
              onClick={toggleNavbar}
              className={classTwo}
              type='button'
              data-toggle='collapse'
              data-target='#navbarSupportedContent'
              aria-controls='navbarSupportedContent'
              aria-expanded='false'
              aria-label='Toggle navigation'
            >
              <span className='icon-bar top-bar'></span>
              <span className='icon-bar middle-bar'></span>
              <span className='icon-bar bottom-bar'></span>
            </button>

            <div className={classOne} id='navbarSupportedContent'>
              <ul className='navbar-nav m-auto'>
                <li className='nav-item'>
                  <Link href='/'>
                    <a className='nav-link'>Home</a>
                  </Link>
                </li>

                <li className='nav-item'>
                  <Link href='/about-us' activeClassName='active'>
                    <a className='nav-link'>About Us</a>
                  </Link>
                </li>
                <li className='nav-item'>
                  <Link href='/services' activeClassName='active'>
                    <a className='nav-link'>Services</a>
                  </Link>
                </li>
                <li className='nav-item'>
                  <Link href='/case-studies'>
                    <a className='nav-link'>Case Studies</a>
                  </Link>
                </li>

                <li className='nav-item'>
                  <Link href='/blog' activeClassName='active'>
                    <a className='nav-link'>Blog</a>
                  </Link>
                </li>

                <li className='nav-item'>
                  <Link href='/contact' activeClassName='active'>
                    <a className='nav-link'>Contact</a>
                  </Link>
                </li>
              </ul>
            </div>

            <div className='others-option'>
              <Link href='/contact'>
                <a className='default-btn style-two'>
                  <span className='ri-edit-2-line'></span>Get A Free Quote
                </a>
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
