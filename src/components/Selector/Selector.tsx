import {type FC, useState} from "react";
import arrowDown from "../../assets/selectorArrow/arrow_down.svg";
import arrowUp from "../../assets/selectorArrow/arrow_up.svg";
import type {IGeneral} from "../../interfaces/IGeneral.ts";

type PropsType = {
    label?:string;
    options:IGeneral[];
    value:string[];
    onChange:(value:string[]) => void;
    selectorWidth:string;
    placeholder?:string;
}
const Selector: FC<PropsType> = ({label, selectorWidth, placeholder = '', options,value,onChange}) => {
    const [isOpen,setIsOpen] = useState<boolean>(false)
    const [search,setSearch] = useState('')

    const filtered = options.filter(option => option.name.toLowerCase().includes(search.toLowerCase()))
    const selected = options.find(option => option.value===value[0])
    return (
        <div className={`relative flex flex-col gap-[4px] font-rubik text-sm font-normal leading-[20px]
            tracking-[0.2px] text-[#5E626B] `}
             style={{width: selectorWidth}}>
            {label && <label>{label}</label>}
            <div
                onClick={()=>{setIsOpen(!isOpen)}}
                className={`h-[48px] border  px-[20px] flex justify-between items-center 
            cursor-pointer 
            ${isOpen ? 'border-[#000000]' : 'border-[#E3E8EE]'}
            `}>
                <span className={`${selected ? 'text-black' : ''}`}>{selected ?
                    selected.name : placeholder}</span>
                <div className={'w-[32px] h-[32px] flex justify-center items-center'}>
                    {isOpen ? <img src={arrowUp} alt=""/> : <img src={arrowDown} alt=''/>}


                </div>

            </div>
            {isOpen &&

                      <div className={`absolute top-full left-0 w-full max-h-[160px] overflow-y-auto bg-white border border-black 
                      border-t-0 z-10`}>
                          <input type="text" value={search}
                                 onChange={(e)=>setSearch(e.target.value)}
                              placeholder={'Search'}
                                 className={`w-full px-[25px] py-[8px] focus:outline-none border-b border-[#E3E8EE]`}
                          />
                          {filtered.map(option =>
                              <li
                                  key={option.value}
                                  onClick={()=>{onChange([option.value]); setIsOpen(false); setSearch('')}}
                                  className={`flex justify-start items-center gap-[12px] px-[25px] py-[8px]
                                   font-rubik font-light text-sm leading-[20px] tracking-[0.2px] cursor-pointer
                                   text-[#5E626B] hover:bg-[#C4C4C4] hover:text-[#000000] 
                                  `}
                              >
                                  {option.name}
                              </li>
                          )}
                      </div>
            }
        </div>
    );
};

export default Selector;