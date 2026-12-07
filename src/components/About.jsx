import React from 'react'
import { Tilt } from 'react-tilt'
import { motion } from 'framer-motion'
import { styles } from '../styles'
import { services } from '../constants'
import { fadeIn, textVariant } from '../utils/motion'
import   SectionWrapper   from '../hoc/SectionWrapper'


const ServiceCard = ( {index, title, icon }) => {

  return (
  <Tilt className='xs:w-[250px] w-full'>

    <motion.div 
    variants={fadeIn('right', 'spring', 0.5 * index, 0.75)}
    className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card '
    >
      <div
      options={{
        max: 45,
        scale: 1,
        speed: 450,
      }}
      className='bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'
      >

        <img src={icon} alt={title} className='w-16 h-16 object-contain' />
        
        <h3 className='text-white text-[20px] font-bold text-center'>{title}</h3>


      </div>

    </motion.div>

  </Tilt>
  )
}

const About = () => {
  return (
    <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Introduction</p>
      <h2 className={styles.sectionHeadText}>Overview.</h2>
    </motion.div>

    <motion.p 
    variants={fadeIn('','',0.1,1)}
    className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
    >
    Experienced Full Stack Developer & AI Engineer with a passion for creating efficient, scalable, and user-friendly web applications. 
    Proficient in both front-end and back-end development technologies, with a strong foundation in computer science principles. 
    Experienced in integrating AI into real products, from process automation to LLM-powered features.
    Seeking opportunities to leverage my skills and expertise in a dynamic development environment.

    </motion.p>

    <div className='mt-20 mx-auto max-w-[840px] flex flex-wrap justify-center gap-10'>

      {services.map((service, index) => (
        <ServiceCard key={service.title} index={index} {...service}></ServiceCard>
      ))}

    </div>
    </>

    )
}

export default SectionWrapper(About, "about")