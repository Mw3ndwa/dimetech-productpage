import Link from 'next/link';

const ChatBanner = () => {
  return (
    <section className='chat-banner style-3 section-padding'>
      <div className='container'>
        <div className='row align-items-center'>
          <div className='col-lg-7'>
            <span className='sub-title'>READY TO STARTED?</span>
            <div className='info'>
              <h3>
                <span>GOT A DIGITAL </span> CHALLENGE YOU&apos;RE LOOKING TO
                TACKLE?
              </h3>
            </div>
          </div>
          <div className='col-lg-5'>
            <div className='bttns text-end '>
              <Link href='/contact'>
                <a className='btn rounded-pill bg-white border-1 border-white text-dark sm-butn me-2'>
                  <span>Let’s Chat</span>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatBanner;
