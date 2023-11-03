import React from 'react';
import Link from 'next/link';
import { getblogData } from '@/utils/blog';
import { useQuery } from 'react-query';

const BlogCard = () => {
  const assetsUrl = process.env.NEXT_PUBLIC_ASSETS_URL;
  const { data: blog, isSuccess } = useQuery(
    'blog',
    async () => await getblogData()
  );
  return (
    <>
      <div className='blog-style-area pb-70'>
        <div className='container'>
          <div className='section-title with-max-width'>
            <h2>Latest News</h2>
            <p>Musings on everything media and digital</p>
          </div>

          <div className='row justify-content-center'>
            {isSuccess &&
              blog.map((blog) => (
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
                      <Link href={`blog/${blog.id}`}>
                        <a>
                          <img
                            src={`${assetsUrl}/${blog.blogImage.id}`}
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
                        <li>March 15, 2022</li>
                      </ul>
                      <h3>
                        <Link href={`blog/${blog.blogTitle}`}>
                          <a>{blog.blogTitle}</a>
                        </Link>
                      </h3>
                      <p>{blog.blogExcerpt}</p>

                      <Link href={`blog/${blog.id}`}>
                        <a className='default-btn'>
                          <span className='ri-arrow-right-s-line'></span>Read
                          More
                        </a>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogCard;
