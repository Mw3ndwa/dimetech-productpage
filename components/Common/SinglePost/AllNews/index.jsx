import Details from './Details';
import Metadata from './Metadata';
import Content from './Content';
import Comments from './Comments';
import Sidebar from './Sidebar';

import { getblogData } from '@/utils/blog';
import { useQuery } from 'react-query';

const AllNews = ({ isWide, style = '4', rtl }) => {
  const assetsUrl = process.env.NEXT_PUBLIC_ASSETS_URL;
  const { data: blog, isSuccess } = useQuery(
    'blog',
    async () => await getblogData()
  );

  const item = isSuccess && blog;

  return (
    <section className='all-news section-padding pt-50 blog bg-transparent style-3'>
      <div className='container'>
        <Details details={{ title: item.blogTitle }} style={style} rtl={rtl} />
        <div className='row gx-4 gx-lg-5'>
          <div className={isWide ? 'col-lg-12' : 'col-lg-8'}>
            <Metadata
              metadata={{
                imgLetter: item.imgLetter,
                user: item.user_created,
              }}
              rtl={rtl}
            />
            <div className='blog-content-info'>
              <Content style={style} rtl={rtl} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AllNews;
