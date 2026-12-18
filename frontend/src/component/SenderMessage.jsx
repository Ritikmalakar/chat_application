import React, { useRef, useEffect } from 'react'

function SenderMessage({ message, image }) {

  const scroll = useRef()

  useEffect(() => {
    scroll.current?.scrollIntoView({ behavior: "smooth" })
  }, [message, image])

  return (
    <div className="flex justify-end mb-3">

      <div
        ref={scroll}
        className="bg-blue-600 text-white px-4 py-2 rounded-2xl rounded-br-none max-w-[70%]"
      >

        {image && (
          <img
            src={image}
            alt="Sent"
            className="w-full max-w-[250px] rounded-lg mb-2 object-cover"
          />
        )}

        {message && <h1>{message}</h1>}

      </div>

    </div>
  )
}

export default SenderMessage