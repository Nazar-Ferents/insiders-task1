import type {FC} from "react";
import Button from "../Button/Button.tsx";

type PropsType = {
    isOpen: boolean,
    onClose:()=>void,
}
const Modal:FC<PropsType> = ({isOpen,onClose}) => {
    if(!isOpen)return null;
    return (
        <div className={`flex fixed inset-0 justify-center items-center bg-black/50 `}>
            <div className={`h-[444px] w-[720px] border border-[#000000] p-[30px] gap-[60px] flex flex-col
        justify-center items-center bg-[#FFFFFF]
        `}>
                <h1 className={`uppercase font-karla font-medium text-2xl leading-[32px] tracking-[6px] text-[#000000]
            `}>Add User</h1>
                <div className={`flex justify-end gap-[20px] h-[48px] w-[600px]`}>
                    <Button buttonWidth={'100px'} onClick={onClose}>Cancel</Button>
                    <Button buttonWidth={'150px'} onClick={onClose}>Add</Button>
                </div>


            </div>
        </div>

    );
};

export default Modal;