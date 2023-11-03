import React from 'react';

const ContactInfo = () => {
  return (
    <>
      <div className='pt-100 pb-70'>
        <div className='container'>
          <div className='row justify-content-center'>
            <div className='col-lg-3 col-sm-6 col-md-6'>
              <div className='single-contact-info-box text-center'>
                <div className='icon'>
                  <i className='ri-map-pin-2-line'></i>
                </div>
                <h3>Address:</h3>
                <p>92 Banda Lane, Karen</p>
              </div>
            </div>

            <div className='col-lg-3 col-sm-6 col-md-6'>
              <div className='single-contact-info-box text-center'>
                <div className='icon'>
                  <i className='ri-time-line'></i>
                </div>
                <h3>Working Hours:</h3>
                <p>
                  Open Monday to Friday
                  <br />
                  From 08:00 AM to 5:00 PM
                </p>
              </div>
            </div>

            <div className='col-lg-3 col-sm-6 col-md-6'>
              <div className='single-contact-info-box text-center'>
                <div className='icon'>
                  <i className='ri-mail-unread-line'></i>
                </div>
                <h3>Email Address:</h3>
                <p>
                  <a href='mailto:info@dimetechgroup.com'>
                    hello@dimetechgroup.com
                  </a>
                  <br />
                  <a href='mailto:info@dimetechgroup.com'>
                    info@dimetechgroup.com
                  </a>
                </p>
              </div>
            </div>

            <div className='col-lg-3 col-sm-6 col-md-6'>
              <div className='single-contact-info-box text-center'>
                <div className='icon'>
                  <i className='ri-phone-line'></i>
                </div>
                <h3>Call Us</h3>
                <p>
                  <a href='tel:+254 202008807'>+254 202008807</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactInfo;
