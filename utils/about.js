import fetchData from '@/utils/fetchData';

export const getaboutusData = async () => {
  const data = await fetchData(
    `query aboutusData {
        aboutUs{
          id
          aboutText
          aboutTitle
          aboutExcerpt
          aboutSubtitle
          aboutImage{id}
        }
    }`,
    {
      variables: {},
    }
  );

  return data.data.aboutUs;
};
