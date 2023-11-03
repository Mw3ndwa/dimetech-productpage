import fetchData from '@/utils/fetchData';

export const getblogData = async () => {
  const data = await fetchData(
    ` query blogData {
          blog( filter:{ featured: { _eq: true } }) {
                id
                blogTitle
                blogImage {
                id
                }
                blogContent
                blogExcerpt
                date_created
                user_created {
                first_name
                }
                tag
                featured
            }
        }`,
    {
      variables: {},
    }
  );

  return data.data.blog;
};
