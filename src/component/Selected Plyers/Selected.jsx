import React from 'react';

const Selected = () => {
    return (
        <div className='text-black max-w-7xl mx-auto flex justify-between items-center p-4 md:p-0   mb-7'>
           <h2>Available Players</h2>
           <div>
               <button className='btn'>Available</button>
               <button className='btn'>Selected <span>(0)</span></button>
           </div>
        </div>
    );
};

export default Selected;