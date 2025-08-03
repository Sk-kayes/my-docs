import React, { useRef } from 'react'
import Card from './Card'

const Foreground = () => {
  const ref = useRef(null)
  const data = [
    {
      desc: "This is the background color of the card that will be displayed.",
      fileSize: ".9mb",
      close: true,
      tag: {
        isOpen: true,
        tagTitle: "Download Now",
        tagColor: "green"
      }
    },
    {
      desc: "This is the background color of the card that will be displayed.",
      fileSize: ".9mb",
      close: false,
      tag: {
        isOpen: true,
        tagTitle: "Download Now",
        tagColor: "blue"
      }
    },
    {
      desc: "This is the background color of the card that will be displayed.",
      fileSize: ".9mb",
      close: true,
      tag: {
        isOpen: false,
        tagTitle: "Upload",
        tagColor: "red"
      }
    }
  ]
  return (
    <div ref={ref} className='fixed top-0 left-0 z-[3] w-full h-full bg-sky-800/2 flex gap-10 flex-wrap p-5'>
        {
          data.map((item, idx)=> (
            <Card data={item} reference={ref} />
          ))
        }
    </div>
  )
}

export default Foreground