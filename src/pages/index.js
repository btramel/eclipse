import SEO from '@/components/SEO'
import Nav from '@/components/Nav'
import Image from 'next/image'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import Inspection from '@/components/Inspection'
import { motion } from 'framer-motion'
export default function Home() {
  return (
    <main
      id='top'
      className={`flex min-h-screen max-w-[2000px] mx-auto flex-col items-center justify-between bg-[--dark] text-[--light] font-sans text-sm sm:text-base`}
    >
      <SEO site={{ title: 'Eclipse Construction' }} />

      <Nav
        navItems={[
          { title: 'services', link: '#services', mobile: 'hidden' },
          { title: 'our story', link: '#about', mobile: 'hidden' },
          { title: '507-369-4988', link: '#inspection' },
        ]}
      />
      <Hero />
      <Services />
      <About />
      <Inspection />
      <footer className='flex text-xs sm:text-sm justify-between items-center h-full w-full p-4 border-[1px] border-[--dark] border-t-[--accent]'>
        <div className='flex flex-col gap-1'>
          <p>MN #BC794989</p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            href='http://bradtramel.com'
            target='_blank'
            rel='noopener noreferrer'
            className='underline underline-offset-4'
          >
            Web Design by Brad Tramel
          </motion.a>
        </div>
        <a href='#top' className='hidden sm:block'>
          <Image
            src='/eclipse-logo-only.jpg'
            width={80}
            height={80}
            className='ml-4'
            alt='Eclipse Construction'
            title='Eclipse Construction'
          />
        </a>
        <div className='flex flex-col gap-2 h-full'>
          <a
            href='mailto:office@eclipseconstructionmn.com'
            className='hover:no-underline hover:text-[--accent]'
          >
            office@eclipseconstructionmn.com
          </a>
          <a
            href='tel:5073694988'
            className='hover:no-underline hover:text-[--accent]'
          >
            507-369-4988
          </a>
        </div>
      </footer>
    </main>
  )
}
