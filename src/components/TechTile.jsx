import React from 'react'
import { motion } from 'framer-motion'
import { zoomIn } from '../utils/motion'

// Mobile version of a technology: dark tile tinted with the brand color.
// Plain CSS on purpose, so nothing depends on WebGL on phones.
const TechTile = ({ name, icon, color, invertOnDark, index }) => (
  <motion.li
    variants={zoomIn(index * 0.05, 0.4)}
    whileTap={{ scale: 0.94 }}
    className='relative w-[calc((100%-1.5rem)/3)] overflow-hidden rounded-2xl border px-1 pt-5 pb-3 flex flex-col items-center gap-3'
    style={{
      borderColor: `${color}55`,
      background: `radial-gradient(circle at 50% 35%, ${color}40 0%, transparent 70%), linear-gradient(160deg, #1d1640 0%, #100d25 100%)`,
      boxShadow: `0 8px 24px -10px ${color}80, inset 0 1px 0 rgba(255, 255, 255, 0.12)`,
    }}
  >
    <img
      src={icon}
      alt=''
      className={`w-12 h-12 object-contain ${invertOnDark ? 'invert' : ''}`}
    />
    <span className='text-white-100 text-[11px] min-[360px]:text-[12px] leading-4 font-medium text-center whitespace-nowrap tracking-tight capitalize'>
      {name}
    </span>
  </motion.li>
)

export default TechTile
