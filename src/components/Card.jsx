import React from 'react'
import { FaRegFileAlt } from "react-icons/fa";
import { LuDownload } from "react-icons/lu";
import { IoClose } from 'react-icons/io5';
import { motion, scale } from "motion/react"


const Card = ({ data, reference }) => {
  return (
    <motion.div drag dragConstraints={reference} whileDrag={{scale : 1.2}} dragElastic={1} dragTransition={{ bounceStiffness: 600, bounceDamping: 10}} className='relative w-60 h-72 rounded-[45px] bg-zinc-900/90 text-white px-8 py-15 overflow-hidden'>
      <FaRegFileAlt />
      <p className='text-sm leading-tight mt-5 font-semibold'>{data.desc}</p>
      <div className='footer absolute bottom-0 left-0 w-full'>
        <div className='flex items-center justify-between mb-2 px-8 py-2'>
          <h5>{data.fileSize}</h5>
          <san className="w-8 h-8 rounded-full bg-zinc-600 flex items-center justify-center">
            {
              data.close ? <IoClose /> : <LuDownload size="0.9em" color='#fff' />
            }
          </san>
        </div>
        {
          data.tag.isOpen && (
            <div className={`tag w-full py-4 text-sm font-semibold ${data.tag.tagColor === "blue" ? "bg-blue-600" : "bg-green-600"} flex items-center justify-center`}>
              <h3>{data.tag.tagTitle}</h3>
            </div>
          )
        }
      </div>
    </motion.div>
  )
}

export default Card