import React, { useState } from 'react';

const EventHandling4 = () => {
    const [isHover, setIsHover] = useState(false);
    const style = {
        backgroundColor: isHover ? 'lightblue' : 'white',
        padding: '10px'
    };
    return (
        <div style={style} onMouseEnter={() => setIsHover(true)} 
        onMouseLeave={() => setIsHover(false)}>
            Hover over this box to change its color.
        </div>
    );
}
export default EventHandling4;