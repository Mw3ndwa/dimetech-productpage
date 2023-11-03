import fetchData from '@/utils/fetchData';

export const gettestimonailData = async () => {
  const data = await fetchData(
    `query testimonialData {
        Testimonials{
            id
            clientName
            clientLogo{
            id
            }
            clientTestimonial
            clientPosition
        }
    }`,
    {
      variables: {},
    }
  );

  return data.data.Testimonials;
};
