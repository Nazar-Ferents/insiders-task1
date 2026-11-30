import {type FC} from "react";
import arrowDown from "../../assets/selectorArrow/arrow_down.svg";

type PropsType = {
    label?:string;
    selectorWidth:string;
    placeholder?:string;
}
const Selector: FC<PropsType> = ({label, selectorWidth, placeholder = ''}) => {
    return (
        <div className={`flex flex-col gap-[4px] font-rubik text-sm font-normal leading-[20px]
            tracking-[0.2px] text-[#5E626B]`}
             style={{width: selectorWidth}}>
            {label && <label>{label}</label>}
            <div className={`h-[48px] border border-[#E3E8EE] px-[20px] flex justify-between items-center 
            cursor-pointer`}>
                <span>{placeholder}</span>
                <div className={'w-[32px] h-[32px] flex justify-center items-center'}>
                    <img src={arrowDown} alt=""/>

                </div>

            </div>
        </div>
    );
};

export default Selector;