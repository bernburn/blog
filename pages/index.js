import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hi! I am Bern Ricel Musngi. I love reading webnovels, coding, and daydreaming. I listen to Lana Del Rey, Coldplay, and CAS. I love eating carbonara. In five years' time, I see myself as "homeless" because I will be busy traveling the world, exploring new cultures, and meeting new people. I will be living a simple life, free from the constraints of material possessions. I will be happy and content with my life choices.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}