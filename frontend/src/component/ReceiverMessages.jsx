import React, { useEffect, useRef } from 'react'

function ReceiverMessages({ message, image }) {

  const scroll = useRef()

  useEffect(() => {
    scroll.current?.scrollIntoView({ behavior: "smooth" })
  }, [message, image])

  return (
    <div className="flex justify-start mb-3">

      <div className="bg-gray-800 text-white px-4 py-2 rounded-2xl rounded-bl-none max-w-[70%]" ref={scroll}>

        {image && (
          <img
            src={image}
            alt="Received"
            className="w-full max-w-[250px] rounded-lg mb-2 object-cover"
          />
        )}

        {message && (
          <h1 >{message}</h1>
        )}

      </div>

    </div>
  )
}

export default ReceiverMessages