import fetchData from '@/utils/fetchData';

export const getserviceData = async () => {
  const data = await fetchData(
    `query serviceData {
         ourServices{
            serviceName
            serviceIntro
            slug
            serviceImage{
            id
            } 
        }
    }`,
    {
      variables: {},
    }
  );

  return data.data.ourServices;
};
