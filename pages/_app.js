import React from 'react';
import AOS from 'aos';
import '../node_modules/aos/dist/aos.css';
import '../styles/bootstrap.min.css';
import '../styles/animate.min.css';
import '../styles/remixicon.css';
import 'react-accessible-accordion/dist/fancy-example.css';
import 'swiper/css';
import 'swiper/css/bundle';
// Globals Styles
import '../styles/globals.css';
//Additional css
import '../styles/style.css';
// Responsive Styles
import '../styles/responsive.css';

import Head from 'next/head';
import ScrollToTop from '@/components/Layout/ScrollToTop';
import { QueryClientProvider, QueryClient } from 'react-query';
const queryClient = new QueryClient();
function MyApp({ Component, pageProps }) {
  React.useEffect(() => {
    AOS.init();
  }, []);
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <Head>
          <title>Dimetech group</title>
          <meta
            name='viewport'
            content='initial-scale=1.0, width=device-width'
          />
        </Head>

        <Component {...pageProps} />

        <ScrollToTop />
      </QueryClientProvider>
    </>
  );
}

export default MyApp;
