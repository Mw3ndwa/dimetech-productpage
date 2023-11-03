import fetchData from '@/utils/fetchData';

export const getblogData = async () => {
  const data = await fetchData(
    ` query blogData {
          blog{
                id
                blogTitle
                blogImage{
                id
                }
                blogContent
                blogExcerpt
                date_created
                user_created{
                first_name
                 avatar{
                    id
                   }
                }
                tag
            }
        }`,
    {
      variables: {},
    }
  );

  return data.data.blog;
};
