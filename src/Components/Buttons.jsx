import React from 'react'

function Button(props) {
  const {children, style} = props;
  return (
    <button  style={style ? style: { color: 'white'}} className='px-8  py-3  rounded-full  font-semibold '>{children}</button>
  )
}

export default Button