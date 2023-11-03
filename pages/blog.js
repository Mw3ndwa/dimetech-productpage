import React from 'react';
import Navbar from '@/components/Layout/Navbar';
import Footer from '@/components/Common/Footer';
import ChatBanner from '@/components/Common/ChatBanner';
import directus from 'lib/directus';
import Link from 'next/link';

export default function Blog({ posts }) {
  const assetsUrl = process.env.NEXT_PUBLIC_ASSETS_URL;

  return (
    <>
      <Navbar />

      <div className='blog-style-area pb-70'>
        <div className='container'>
          <div className='section-title with-max-width'>
            <h2>Latest News</h2>
            <p>Musings on everything media and digital</p>
          </div>

          <div className='row justify-content-center'>
            {posts.map((blog) => (
              <div
                key={blog.id}
                className='col-lg-4 col-md-6'
                data-aos='fade-up'
                data-aos-delay='200'
                data-aos-duration='1200'
                data-aos-once='true'
              >
                <div className='blog-style-card'>
                  <div className='blog-image'>
                    <Link href={`blog/${blog.slug}`}>
                      <a>
                        <img
                          src={`${assetsUrl}/${blog.blogImage}`}
                          width={360}
                          height={220}
                          alt='image'
                        />
                      </a>
                    </Link>
                  </div>
                  <div className='blog-content'>
                    <ul className='meta'>
                      <li>
                        By <a href='#'>{blog.user_created.first_name}</a>
                      </li>
                      <li>{blog.published}</li>
                    </ul>
                    <h3>
                      <Link href={`blog/${blog.slug}`}>
                        <a>{blog.blogTitle}</a>
                      </Link>
                    </h3>
                    <p>
                      {blog.blogExcerpt.length > 100
                        ? `${blog.blogExcerpt.substring(0, 100)}...`
                        : blog.blogExcerpt}
                    </p>

                    <Link href={`blog/${blog.slug}`}>
                      <a className='default-btn'>
                        <span className='ri-arrow-right-s-line'></span>Read More
                      </a>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ChatBanner />

      <Footer />
    </>
  );
}

export const getStaticProps = async () => {
  const res = await directus.items('blog').readByQuery({
    limit: -1,
    filter: { status: { _eq: 'published' } },
    fields: [
      'blogTitle',
      'slug',
      'id',
      'blogImage',
      'blogExcerpt',
      'user_created.avatar',
      'user_created.first_name',
      'date_created',
      'published',
    ],
  });

  return {
    props: {
      posts: res.data,
    },
  };
};
