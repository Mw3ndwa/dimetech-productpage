import Navbar from '@/components/Layout/Navbar';
import Document, { Html, Head, Main, NextScript } from 'next/document';

class MyDocument extends Document {
  render() {
    return (
      <Html lang='zxx'>
        <Head>
          <link rel='icon' href='/images/favicon-1.png' />
          <link
            rel='stylesheet'
            href='https://fonts.cdnfonts.com/css/oxanium'
          />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
