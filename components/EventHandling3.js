
import React, { useState } from 'react';

const EventHandling3 = () => {
const items =[ {id: 1, name:'Item 1', name:'Item 2', name: 'Item 3', active: true},
     {id: 2, name:'Item 4', name:'Item 5', name: 'Item 6', active: false},];
const [activeItem, setActiveItem] = useState('active');

const filItems = items.filter(item => activeItem === 'active' ? item.active : !item.active);
return (
    <div>
        <button onClick={() => setActiveItem('active')}>Show Active</button>
        <button onClick={() => setActiveItem('inactive')}>Show Inactive</button>
        <ul>
            {filItems.map(item => <li key={item.id}>{item.name}</li> )}
        </ul>
    </div>
);
}
export default EventHandling3;