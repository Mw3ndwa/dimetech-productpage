import BlogDetailsContent from '@/components/Blog/BlogDetailsContent';
import ChatBanner from '@/components/Common/ChatBanner';
import Footer from '@/components/Common/Footer';
import PageTitle from '@/components/Common/PageTitle';
import Navbar from '@/components/Layout/Navbar';
import getData from '@/utils/getData';
import { SingleblogData } from '@/utils/SingleBlog';
import { Directus } from '@directus/sdk';
import { getDirectusClient } from 'lib/directus';

import React from 'react';
export async function getServerSideProps(context) {
  const directus = new Directus({
    url: 'https://uxi6uhj9.directus.app',
    project: '_',
    auth: {
      strategy: 'email',
      email: 'ekabue0@gmail.com',
      password: 'cU4l!R^T^OhO',
    },
  });
  const { id } = context.query;
  const item = await directus.items('articles', { filter: { id } });

  return {
    props: {
      item: item[0],
    },
  };
}

export default function blogTitle({ item }) {
  console.log(item);
  return (
    <div>
      <Navbar />

      <PageTitle homeText='Home' pageTitle='yt' />
      <BlogDetailsContent />
      <ChatBanner />

      <Footer />
    </div>
  );
}
