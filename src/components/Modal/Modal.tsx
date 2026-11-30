import {type FC, useState} from "react";
import Button from "../Button/Button.tsx";
import FullNameInput from "../FullNameInput/FullNameInput.tsx";
import Selector from "../Selector/Selector.tsx";
import {departments} from "../../data/departments.ts";
import {countries} from "../../data/countries.ts";
import {statuses} from "../../data/statuses.ts";

type PropsType = {
    isOpen: boolean,
    onClose:()=>void,
}
const Modal:FC<PropsType> = ({isOpen,onClose}) => {
    const [name, setName] = useState<string>('');
    const [department, setDepartment] = useState<string[]>([]);
    const [country, setCountry] = useState<string[]>([]);
    const [status, setStatus] = useState<string[]>([]);


    if(!isOpen)return null;
    return (
        <div className={`flex fixed inset-0 justify-center items-center bg-black/50`}>
            <div className={`w-[720px] border border-[#000000] p-[60px] gap-[40px] flex flex-col items-center bg-[#FFFFFF]`}>
                <h1 className={`uppercase font-karla font-medium text-2xl leading-[32px] tracking-[6px] text-[#000000]`}>
                    Add User
                </h1>

                <div className={`flex flex-col gap-[24px]`}>
                    <div className={`flex gap-[40px]`}>
                        <FullNameInput value={name} onChange={setName} inputWidth={'280px'}/>
                        <Selector selectorWidth={'280px'} label={'Department'} options={departments}
                                  value={department} onChange={setDepartment} placeholder={'Select department'}/>
                    </div>
                    <div className={`flex gap-[40px]`}>
                        <Selector selectorWidth={'280px'} label={'Country'} options={countries}
                                  value={country} onChange={setCountry} placeholder={'Select country'}/>
                        <Selector selectorWidth={'280px'} label={'Status'} options={statuses}
                                  value={status} onChange={setStatus} placeholder={'Select status'}/>
                    </div>
                </div>

                <div className={`flex justify-end gap-[20px] w-full`}>
                    <Button buttonWidth={'120px'} onClick={onClose}>Cancel</Button>
                    <Button buttonWidth={'150px'} onClick={onClose}>Add</Button>
                </div>
            </div>
        </div>
    );
};

export default Modal;