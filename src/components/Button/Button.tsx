import type {FC, ReactNode} from "react";

type PropsType = {
    children:ReactNode,
    buttonWidth:string,
    disabled?:boolean,
    onClick:()=>void
}
const Button:FC<PropsType> = ({children,buttonWidth,disabled,onClick}) => {
    return (
        <button
            disabled={disabled}
            className={`h-[48px] border flex justify-center items-center border-[#C4C4C4] 
        font-rubik font-light text-sm leading-[20px] tracking-[0.2px] cursor-pointer 
        transition enabled:hover:bg-[#F0F0F0] disabled:text-[#C4C4C4] disabled:cursor-not-allowed`}
            style={{width:buttonWidth}}
            onClick={onClick}
            >
            {children}
        </button>
    );
};

export default Button;