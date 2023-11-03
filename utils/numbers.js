import fetchData from '@/utils/fetchData';

export const getnumbersData = async () => {
  const data = await fetchData(
    `query numbersData {
      ourNumbers{
            id
            number
            info
            icon
        }
    }`,
    {
      variables: {},
    }
  );

  return data.data.ourNumbers;
};
