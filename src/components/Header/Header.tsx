import {NavLink} from "react-router-dom";

const Header = () => {
    return (
        <div className={`flex justify-center items-center w-full gap-[20px] h-[88px] border-b
          border-b-[#000000]
         `}>
           <NavLink to={'/editUsers'} className={({isActive})=>`
            font-rubik font-light text-sm text-[#000000] leading-[20px] tracking-[0.2px] w-[200px] h-[48px] 
             border border-[#C4C4C4] flex justify-center items-center cursor-pointer
             ${isActive ? 'bg-[#C4C4C4]' : ''}

           `}>Edit Users</NavLink>
           <NavLink className={({isActive})=>`
            font-rubik font-light text-sm text-[#000000] leading-[20px] tracking-[0.2px] w-[200px] h-[48px] 
             border border-[#C4C4C4] flex justify-center items-center cursor-pointer
             ${isActive ? 'bg-[#C4C4C4]' : ''}

           `}  to={'/'}>Users</NavLink>
        </div>
    );
};

export default Header;