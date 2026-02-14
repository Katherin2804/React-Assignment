import React, { useState } from 'react';

const EventHandling = () => {
  const [isShown, setIsShown] = useState(false);
  return (
    <div>
       
        <button onClick={() => setIsShown(!isShown)}>
          {isShown ? 'Hide' : 'Show'} 
        </button>
         {isShown && <p>This is the Event Handling Lab!</p>}
       </div>
    );
       };
export default EventHandling;