import fetchData from '@/utils/fetchData';

export const getsettingsData = async () => {
  const data = await fetchData(
    `query settingsData {
      generalSettings{
            id
            Logo{
                id
            }
            siteFavicon{
                id
            }
            siteTitle
            companyPhone
            companyEmail
            facebook
            instagram
            linkedIn
        }
    }`,
    {
      variables: {},
    }
  );

  return data.data.generalSettings;
};
