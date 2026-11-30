import {type FC, useState} from "react";
import arrowDown from "../../assets/selectorArrow/arrow_down.svg";
import arrowUp from "../../assets/selectorArrow/arrow_up.svg";
import arrowDisabled from "../../assets/selectorArrow/arrow_disabled.svg";
import tick from "../../assets/selectorArrow/tick.svg";
import type {IGeneral} from "../../interfaces/IGeneral.ts";

type PropsType = {
    label?:string;
    options:IGeneral[];
    value:string[];
    onChange:(value:string[]) => void;
    selectorWidth:string;
    placeholder?:string;
    multiple?:boolean;
    disabled?:boolean;
}
const Selector: FC<PropsType> = ({label, selectorWidth, placeholder = '', options,value,onChange,multiple,disabled}) => {
    const [isOpen,setIsOpen] = useState<boolean>(false)
    const [search,setSearch] = useState('')

    const filtered = options.filter(option => option.name.toLowerCase().includes(search.toLowerCase()))
    const selected = filtered.find(option => option.value===value[0])

    const selectedOptions = options.filter(option => value.includes(option.value))
    const otherOptions = filtered.filter(option => !value.includes(option.value))
    const sorted = multiple ? [...selectedOptions,...otherOptions] : filtered

    const handleSelect = (option:IGeneral)=>{
        if(multiple){
            if(value.includes(option.value)){
                onChange(value.filter(item=> item !== option.value));
            }else{
                onChange([...value,option.value]);
            }
        }else{
            onChange([option.value]);
            setIsOpen(false);
        }
        setSearch('')
    }
    return (
        <div className={`relative flex flex-col gap-[4px] font-rubik text-sm font-normal leading-[20px]
            tracking-[0.2px] text-[#5E626B] `}
             style={{width: selectorWidth}}>
            {label && <label>{label}</label>}
            <div
                onClick={()=>{if(!disabled) setIsOpen(!isOpen)}}
                className={`h-[48px] border  px-[20px] flex justify-between items-center 
            ${isOpen ? 'border-[#000000]' : 'border-[#E3E8EE]'}
            ${disabled ? 'cursor-not-allowed text-[#C4C4C4]' : 'cursor-pointer'}
            `}>
                <span
                    className={`${!disabled && (multiple ? value.length > 0 : selected) ? 'text-black' : ''}`}>
                                 {multiple ?
                                  (value.length > 0 ? `Selected (${value.length})` : placeholder)
                                  : (selected ? selected.name : placeholder)}
                </span>
                <div className={'w-[32px] h-[32px] flex justify-center items-center'}>
                    {disabled ? <img src={arrowDisabled} alt=""/> :
                        (isOpen ? <img src={arrowUp} alt=""/> : <img src={arrowDown} alt=''/>)}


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
                          {sorted.map(option =>
                              <li
                                  key={option.value}
                                  onClick={()=>{handleSelect(option)}}
                                  className={`flex justify-start items-center gap-[12px] px-[25px] py-[8px]
                                   font-rubik font-light text-sm leading-[20px] tracking-[0.2px] cursor-pointer
                                   text-[#5E626B] hover:bg-[#C4C4C4] hover:text-[#000000] 
                                  `}
                              >
                                  {multiple && (
                                      <span
                                          className={`w-[20px] h-[20px] border border-black flex justify-center items-center 
                                          ${value.includes(option.value) ? 'bg-black' : ''}`}>
                                           {value.includes(option.value) && <img src={tick} alt="tick"/>}
                                      </span>
                                  )}
                                  {option.name}
                              </li>
                          )}
                      </div>
            }
        </div>
    );
};

export default Selector;