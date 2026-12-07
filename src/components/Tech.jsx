import React, { useEffect, useState } from 'react'
import { BallsCanvas } from './canvas'
import TechTile from './TechTile'
import SectionWrapper from '../hoc/SectionWrapper'
import { technologies } from '../constants'

// Same breakpoint as the navbar (Tailwind `sm`). Below it the rotating 3D
// balls are replaced by static tiles so nothing depends on WebGL on phones.
const MOBILE_QUERY = '(max-width: 639px)'

const desktopTechnologies = technologies.filter(({ mobileOnly }) => !mobileOnly)

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia(MOBILE_QUERY).matches
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY)
    const handleChange = (e) => setIsMobile(e.matches)

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  return isMobile
}

const Tech = () => {
  const isMobile = useIsMobile()

  if (isMobile) {
    return (
      <ul className='flex flex-wrap justify-center gap-3 list-none'>
        {technologies.map((technology, index) => (
          <TechTile key={technology.name} index={index} {...technology} />
        ))}
      </ul>
    )
  }

  return <BallsCanvas technologies={desktopTechnologies} />
}

export default SectionWrapper(Tech,'')
