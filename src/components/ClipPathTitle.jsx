import React from 'react'

// Galti Sudhari: Props ko {} ke andar destructure kiya
const ClipPathTitle = ({ title, color, bg, className = "", bordercolor }) => {
  return (
    <div className='general-title'>
      <div   
        style={{
          borderColor: bordercolor,
      
        }}
        className={`${className} border-[.5vw] text-nowrap opacity-100`}
      >
        <div 
          className='pb-5 md:px-14 px-3 md:pt-0 pt-3'
          style={{
            backgroundColor: bg,
          }}
        >
          <h2
            style={{
              color: color,
            }}
          > 
            {title}
          </h2>
        </div>
      </div>
    </div>
  )
}

export default ClipPathTitle;
