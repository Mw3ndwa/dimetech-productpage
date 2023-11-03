import { getclientData } from '@/utils/clients';
import { useQuery } from 'react-query';

const Clients = () => {
  const assetsUrl = process.env.NEXT_PUBLIC_ASSETS_URL;
  const { data: clientLogos, isSuccess } = useQuery(
    'clientLogos',
    async () => await getclientData()
  );

  return (
    <section className='clients style-5' data-scroll-index='6'>
      <div className='container'>
        <div className='section-title with-max-width'>
          <h2>Our clients</h2>
          <p>They trusted us we delivered</p>
        </div>

        <div className='content d-flex flex-wrap'>
          {isSuccess &&
            clientLogos.map((client) => (
              <a href='#' className='img img-card' key={client.id}>
                <img
                  src={`${assetsUrl}/${client.Logo.id}`}
                  alt={client.Logo.title}
                />
              </a>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
