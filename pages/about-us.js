import React from 'react';
import Navbar from '@/components/Layout/Navbar';
import PageTitle from '@/components/Common/PageTitle';
import AboutContent from '@/components/AboutUs/AboutContent';
import Process from '@/components/AboutUs/Process';
import ClientsFeedbackStyle2 from '@/components/Common/ClientsFeedbackStyle2';
import Footer from '@/components/Common/Footer';
import WhyChooseUs from '@/components/Common/WhyChooseUs';
import ChatBanner from '@/components/Common/ChatBanner';

export default function AboutUs() {
  return (
    <>
      <Navbar />

      <PageTitle homeText='Home' pageTitle='About Us' />

      <AboutContent />

      <Process />

      <WhyChooseUs />

      <ClientsFeedbackStyle2 />

      <ChatBanner />

      <Footer />
    </>
  );
}
