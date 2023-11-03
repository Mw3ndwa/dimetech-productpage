import { getsettingsData } from '@/utils/globals';
import React from 'react';
import { useQuery } from 'react-query';

const TopHeader = () => {
  const { data: generalSettings, isSuccess } = useQuery(
    'generalSettings',
    async () => await getsettingsData()
  );
  return (
    <>
      <div className='top-header-black-area'>
        <div className='container-fluid'>
          <div className='row align-items-center'>
            <div className='col-lg-7 col-sm-7'>
              <ul className='top-header-black-info'>
                <li>
                  <i className='ri-phone-line'></i>
                  <a href='#'>{isSuccess && generalSettings[0].companyPhone}</a>
                </li>
                <li>
                  <i className='ri-mail-line'></i>
                  <a href='#'>{isSuccess && generalSettings[0].companyEmail}</a>
                </li>
              </ul>
            </div>

            <div className='col-lg-5 col-sm-5'>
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
        </div>
      </div>
    </>
  );
};

export default TopHeader;
