import React, { use } from 'react';
import flagimg from '../../assets/flag.png' ;
import Userimg from '../../assets/user1.png' ;

const AvailabelPlyers = ({ promiseData }) => {
    const plyersData = use(promiseData)
  
    return (
        <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-4 p-4 md:p-0'>
            {
                
                plyersData.map(plyers => 

                    <div key={plyers.ratingPoints} className="card  shadow-sm  p-4 ">
                        <figure>
                            <img src={plyers.plyersImage} alt="" className='w-full md:h-60 object-cover' />
                        </figure>
                        <div className="mt-3 mb-3">
                            <div className='flex items-center font-bold mb-3'>
                                <img src={Userimg} alt="" className='mr-3' /><h3>{plyers.playerName}</h3>
                            </div>

                            <div className='flex justify-between items-center mb-3 border-b pb-3 border-gray-300'>
                                <div className='flex items-center font-bold'>
                                    <img src={flagimg} alt="" className='w-[20px] h-[20px]' />
                                    <span className='ml-2'>{plyers.country}</span>
                                </div>
                                <button className='btn'>{plyers.role}</button>
                            </div>

                            <div className='flex justify-between items-center mb-4 font-bold '>
                                <span>Rating</span>
                                <span>{plyers.rating}</span>
                            </div>

                            <div className='flex justify-between items-center mb-3'>
                                <span className='font-bold'>{plyers.battingStyle}</span>
                                <span>{plyers.bowlingStyle}</span>
                            </div>

                            <div className="card-actions flex justify-between items-center ">
                                <p className='font-bold'>Price: ${plyers.marketValue}</p>
                                <button className="btn btn-xs sm:btn-sm md:btn-md ">Choose Player</button>
                            </div>

                        </div>
                    </div>
                )
            }
                  
        </div>
    );
};

export default AvailabelPlyers;