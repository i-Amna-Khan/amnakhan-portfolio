import React from 'react'
import "./Project.css"

export default function Project(props) {
  const {title,detail,link} = props
  return ( 
    <div>
    <div className="details">
      <h2 className='project-title'>{title}</h2>
      <p className='project-details'>{detail}

      </p>
      <a target="_blank" className='project-btn' href={link}>checkout</a>

    </div>
    </div>


  )
}
