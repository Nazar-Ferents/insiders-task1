import {useState} from "react";
import Selector from "../components/Selector/Selector.tsx";
import Button from "../components/Button/Button.tsx";
import {departments} from "../data/departments.ts";
import {countries} from "../data/countries.ts";
import {statuses} from "../data/statuses.ts";
import basket from "../assets/selectorArrow/basket.svg";
import Modal from "../components/Modal/Modal.tsx";
import {useUsers} from "../hooks/useUsers.ts";


const Users = () => {
    const [isOpen, setOpen] = useState<boolean>(false);
    const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);
    const [country, setCountry] = useState<string[]>([]);
    const [status, setStatus] = useState<string[]>([]);
    const {users,setUsers} = useUsers();
    const filteredUsers = users.filter(user =>
        (selectedDepartments.length === 0 || selectedDepartments.includes(user.department.value)) &&
        (country.length === 0 || country[0] === user.country.value) &&
        (status.length === 0 || status[0] === 'ALL' || status[0] === user.status.value)
    );

    const isFiltersDisabled = selectedDepartments.length < 3
    const handleDepartmentsChange = (value: string[]) => {
        setSelectedDepartments(value);
        if (value.length < 3) {
            setCountry([]);
            setStatus([]);
        }
    };

    const handleResetFilters = () => {
        setSelectedDepartments([]);
        setCountry([]);
        setStatus([]);
    };
    return (
        <div className={'flex flex-col items-center w-full p-[80px] gap-[40px]'}>
            <h1 className={`uppercase font-karla font-medium text-2xl leading-[32px] tracking-[6px] text-[#000000]`}>
                Users
            </h1>

            <div className={'flex flex-col gap-[16px] w-full'}>
                <p className={'font-rubik font-light text-sm text-[#5E626B]'}>
                    Please add at least 3 departments to be able to proceed next steps.
                </p>
                <div className={'flex justify-between items-start w-full'}>
                    <div className={'flex gap-[20px] items-start'}>
                        <Selector selectorWidth={'220px'} options={departments} multiple={true}
                                  value={selectedDepartments} onChange={handleDepartmentsChange}
                                  placeholder={'Select departments'}/>
                        <Selector selectorWidth={'220px'} options={countries}
                                  value={country} onChange={setCountry} placeholder={'Select country'} disabled={isFiltersDisabled}/>
                        <Selector selectorWidth={'220px'} options={statuses}
                                  value={status} onChange={setStatus} placeholder={'All Statuses'} disabled={isFiltersDisabled}/>
                        <button className={'flex justify-center items-center w-[48px] h-[48px] border border-[#C4C4C4] cursor-pointer'}
                        onClick={handleResetFilters}>
                            <img src={basket} alt=""/></button>
                    </div>
                    <Button buttonWidth={'150px'} onClick={() => setOpen(true)}>Add User</Button>
                </div>
            </div>

            <div className={'w-full border border-[#E3E8EE]'}>
                <div className={'grid grid-cols-[1fr_1fr_1fr_1fr_40px] px-[20px] py-[20px] border-b border-[#E3E8EE] font-rubik font-medium text-sm text-black'}>
                    <span>Full Name</span>
                    <span>Department</span>
                    <span>Country</span>
                    <span>Status</span>
                    <span></span>

                </div>
                {filteredUsers.map((user, index) => (
                    <div key={index}
                         className={'grid grid-cols-[1fr_1fr_1fr_1fr_40px] px-[20px] py-[28px] border-b border-[#E3E8EE] font-rubik font-light text-sm text-[#5E626B]'}>
                        <span className={'text-black'}>{user.name}</span>
                        <span>{user.department.name}</span>
                        <span>{user.country.name}</span>
                        <span>{user.status.name}</span>
                        <button onClick={() => setUsers(users.filter(item => item !== user))} className={'cursor-pointer'}>
                            <img src={basket} alt="delete"/>
                        </button>
                    </div>
                ))}
            </div>


            <Modal isOpen={isOpen} onClose={()=>setOpen(false)} />
        </div>
    );
};

export default Users;