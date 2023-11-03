import ChatBanner from '@/components/Common/ChatBanner';
import Footer from '@/components/Common/Footer';
import PageTitle from '@/components/Common/PageTitle';
import Navbar from '@/components/Layout/Navbar';

import directus from 'lib/directus';

export default function blogTitle({ post }) {
  const assetsUrl = process.env.NEXT_PUBLIC_ASSETS_URL;
  const data = post.blogContent;

  return (
    <div>
      <Navbar />

      <PageTitle homeText='Home' pageTitle={post.blogTitle} />
      <div className='blog-details-area ptb-100'>
        <div className='container'>
          <div className='blog-details-header row align-items-center justify-content-center'>
            <div className='col-lg-6 col-md-12'>
              <div className='content'>
                <h1></h1>
                <p>{post.blogExcerpt}</p>
                <div className='post-author-meta'>
                  <div className='d-flex align-items-center'>
                    <img
                      src={`${assetsUrl}/${post.user_created.avatar}`}
                      alt='image'
                    />
                    <div className='title'>
                      <span className='name'>
                        By{' '}
                        <a href='#'>{`${post.user_created.first_name} ${post.user_created.last_name}`}</a>
                      </span>
                      <span className='date'>March 17, 2022</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className='col-lg-6 col-md-12'>
              <div className='image'>
                <img src={`${assetsUrl}/${post.blogImage}`} alt='image' />
              </div>
            </div>
          </div>
          <div className='blog-details-desc'>
            <div className='article-content'>
              <ul className='social-links'>
                <li>
                  <a href='#' target='_blank' className='facebook'>
                    <i className='ri-facebook-fill'></i>
                  </a>
                </li>
                <li>
                  <a href='#' target='_blank' className='twitter'>
                    <i className='ri-twitter-fill'></i>
                  </a>
                </li>
                <li>
                  <a href='#' target='_blank' className='linkedin'>
                    <i className='ri-linkedin-fill'></i>
                  </a>
                </li>
                <li>
                  <a href='#' target='_blank' className='instagram'>
                    <i className='ri-instagram-line'></i>
                  </a>
                </li>
              </ul>
              <div dangerouslySetInnerHTML={{ __html: data }} />
              <div className='article-tags'>
                {post.tag.map((tag, index) => (
                  <a key={index}>{tag}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <ChatBanner />

      <Footer />
    </div>
  );
}

export const getStaticProps = async ({ params }) => {
  const res = await directus.items('blog').readByQuery({
    filter: { slug: params.slug },
    fields: [
      'blogTitle',
      'slug',
      'id',
      'blogImage',
      'blogExcerpt',
      'user_created.avatar',
      'user_created.first_name',
      'user_created.last_name',
      'blogContent',
      'tag',
    ],
  });

  return {
    props: {
      post: res.data[0],
    },
  };
};

export const getStaticPaths = async () => {
  const res = await directus.items('blog').readByQuery({
    limit: -1,
    fields: ['slug'],
  });

  return {
    paths: res.data.map((post) => ({
      params: {
        slug: post.slug,
      },
    })),
    fallback: false,
  };
};
