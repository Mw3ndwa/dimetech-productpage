import React from 'react';

const WhyChooseUs = () => {
  return (
    <>
      <div className='why-choose-us-area ptb-100'>
        <div className='container'>
          <div className='row align-items-center'>
            <div className='col-lg-6 col-md-12'>
              <div className='why-choose-us-content'>
                <span className='sub-title'>WHAT MAKES US DIFFERENT?</span>
                <h2>
                  We are forming forward-thinking teams on the nexus of
                  software, media, and digital marketing.
                </h2>
                <p>
                  In a world where technology is driving creative, we’ve been
                  crafting idea-led, strategic solutions for the past decade. It
                  isn’t just digital, it’s the practical application of ideas,
                  strategy, execution and measurement.
                </p>

                <ul className='list'>
                  <li>
                    <i className='ri-check-fill'></i> We guide you through the
                    online cosmos and accompany you all through to your business
                    goal.
                  </li>
                  <li>
                    <i className='ri-check-fill'></i> We help make you and your
                    business visible.
                  </li>
                  <li>
                    <i className='ri-check-fill'></i> We share our knowledge
                    with our customers without overburdening them.
                  </li>
                  <li>
                    <i className='ri-check-fill'></i> We use extensive research
                    to develop an integrated strategy that achieves your
                    business objectives.
                  </li>
                  <li>
                    <i className='ri-check-fill'></i> We examine and assess your
                    business to identify what the next phase of your evolution
                    could look like.
                  </li>
                </ul>
              </div>
            </div>

            <div className='col-lg-6 col-md-12'>
              <div
                className='why-choose-us-image'
                data-aos='fade-up'
                data-aos-duration='1000'
                data-aos-once='true'
              >
                <img src='/images/why_us.jpeg' alt='image' />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WhyChooseUs;
