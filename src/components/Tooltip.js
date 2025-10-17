import React from 'react'

const Tooltip = ({hover,hover1}) => {
  return (
    <div>
      {
    hover && <p>This is a tooltip</p>
      }

      {
        hover1 && <p>This is another tooltip</p>
      }
    </div>
  )
}

export default Tooltip
