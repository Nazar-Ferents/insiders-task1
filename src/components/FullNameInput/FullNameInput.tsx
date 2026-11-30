import type {FC} from "react";

type PropsType = {
    value:string,
    onChange:(value:string)=>void,
    inputWidth:string,
}
const FullNameInput:FC<PropsType> = ({value,onChange,inputWidth}) => {
    return (
        <div className={'flex gap-[4px] flex-col font-rubik text-sm font-normal leading-[20px] ' +
            'tracking-[0.2px] text-[#5E626B]'}>
            <label >
                Full Name
            </label>
            <input
                type="text"
                value={value}
                onChange={(e)=>onChange(e.target.value)}
                className={`h-[48px] border border-[#E3E8EE] focus:outline-none px-[20px] py-[10px] 
                 placeholder:text-[#5E626B]`}
                style={{width:inputWidth}}
                placeholder={'Enter full name'}
            />

        </div>
    );
};

export default FullNameInput;