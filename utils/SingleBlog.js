import fetchData from '@/utils/fetchData';

export const SingleblogData = async () => {
  const data = await fetchData(
    ` query SingleblogData($slug: String, $cont: String) {
        blog( filter:{ blogTitle: {_eq: $slug}, blogContent:{_eq: $cont} }) {
         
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
