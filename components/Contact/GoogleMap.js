import React from 'react';

const GoogleMap = () => {
  return (
    <>
      <div className='maps'>
        <iframe
          src='https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d22563.3933073005!2d36.765552074862406!3d-1.3674201663165662!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x182f1732a072adb5%3A0x64b65786594e68da!2sdimetechgroup!3m2!1d-1.367978!2d36.758722!5e0!3m2!1sen!2ske!4v1674747461554!5m2!1sen!2ske'
          width='600'
          height='450'
          style={{ border: 0 }}
          allowfullscreen=''
          loading='lazy'
        ></iframe>
      </div>
    </>
  );
};

export default GoogleMap;
