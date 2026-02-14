import React, { useState } from 'react';

export default function Counting() {
const [hoverCount, setHoverCount] = useState(0);
  const [isHover, setIsHover] = useState(false);
    const style = {
        backgroundColor: isHover ? 'lightblue' : 'white',
        padding: '10px'
    };

  const handleMouseOver = () => {
    setHoverCount(hoverCount + 1);
  };

  

  return (
    <div>
      <p>You hovered {hoverCount} times</p>
      <div
        onMouseOver={handleMouseOver}
        
        style={{
          width: "200px",
          height: "200px",
          backgroundColor: "lightgray",
        }}
      > Hover over me

      <div style={style} onMouseEnter={() => setIsHover(true)} 
        onMouseLeave={() => setIsHover(false)}>
            Hover over this box to change its color.
        </div>
      </div>
    </div>
  );
}