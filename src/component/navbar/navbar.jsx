import React from 'react';
import LogoImg from '../../assets/logo.png';
import CoinImg from '../../assets/coin (2).png'
const navbar = () => {
    return (
        <div>
            <div className="navbar bg-white text-black max-w-7xl mx-auto flex flex-col md:flex-row justify-between ">

                <div className='flex-1'>
                    <img src={LogoImg} alt="Logo"/>
                </div>

                <div className="text-[#131313] font-medium">
                    <ul className='flex flex-col md:flex-row items-center gap-9 '>
                    <li><a href="">Home</a></li>
                    <li><a href="">Fixture</a></li>
                    <li><a href="">Teams</a></li>
                    <li><a href="">Schedules</a></li>
                    <li><a href=""></a></li>
                    <button className=" bg-white text-[#131313] flex items-center gap-2 border border-white px-4 py-2  shadow-sm rounded-xl">
                        <span>0</span>
                        <span>Coin</span>
                        <img src={CoinImg} alt="" />
                    </button>
                    </ul>
                </div>


            </div>
        </div>
    );
};

export default navbar;