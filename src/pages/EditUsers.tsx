import Button from "../components/Button/Button.tsx";
import FullNameInput from "../components/FullNameInput/FullNameInput.tsx";
import {useState} from "react";
import Selector from "../components/Selector/Selector.tsx";
import {countries} from "../data/countries.ts";
import {departments} from "../data/departments.ts";
import {statuses} from "../data/statuses.ts";
import {useUsers} from "../hooks/useUsers.ts";
import type {IGeneral} from "../interfaces/IGeneral.ts";
import type {IUser} from "../interfaces/IUser.ts";


const EditUsers = () => {

    const {users,setUsers} = useUsers();
    const [selectedUser, setSelectedUser] = useState<string[]>([]);
    const [name, setName] = useState<string>("");
    const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);
    const [country, setCountry] = useState<string[]>([]);
    const [status, setStatus] = useState<string[]>([]);

    const userOptions:IGeneral[] = users.map((user,index) => ({name:user.name, value:String(index)}))

    const currentUser:IUser | undefined = users[Number(selectedUser[0])];

    const fillForm = (user: IUser) => {
        setName(user.name);
        setSelectedDepartments([user.department.value]);
        setCountry([user.country.value]);
        setStatus([user.status.value]);
    };

    const handleUserChange = (value: string[]) => {
        setSelectedUser(value);
        fillForm(users[Number(value[0])]);
    };

    const hasChanges = !!currentUser && (
        name !== currentUser.name ||
        selectedDepartments[0] !== currentUser.department.value ||
        country[0] !== currentUser.country.value ||
        status[0] !== currentUser.status.value
    );

    const handleUndo = () => {
        if (currentUser) fillForm(currentUser);
    };

    const handleSave = () => {
        const newDepartment = departments.find(item => item.value === selectedDepartments[0]);
        const newCountry = countries.find(item => item.value === country[0]);
        const newStatus = statuses.find(item => item.value === status[0]);
        if (!currentUser || !newDepartment || !newCountry || !newStatus) return;

        const updatedUser: IUser = {
            name,
            department: newDepartment,
            country: newCountry,
            status: newStatus,
        };
        setUsers(users.map((user, index) => index === Number(selectedUser[0]) ? updatedUser : user));
    };





    return (
        <div className={'flex flex-col items-center w-full p-[80px] gap-[80px]'}>
           <h1 className={`uppercase font-karla font-medium text-2xl leading-[32px] tracking-[6px] text-[#000000]
            `}>
               Edit User
           </h1>

            <div className={`flex flex-col gap-[60px] w-full`}>
                <div className={`flex flex-col w-full items-start`}>
                    <Selector selectorWidth={'500px'} label={'User'} options={userOptions}
                              value={selectedUser} onChange={handleUserChange} placeholder={'Select User'}  />
                </div>


                <div className={`flex flex-col gap-[40px] w-full`}>
                    <div>
                        <h2 className={`font-rubik font-normal text-xl leading-[32px] tracking-[0.2px] text-black`}>User Information</h2>
                    </div>
                    <div className={`flex gap-[80px] w-full`}>
                        <FullNameInput value={name} onChange={setName} inputWidth={'500px'}/>
                        <Selector selectorWidth={'500px'} label={'Departments'} options={departments}
                                  value={selectedDepartments} onChange={setSelectedDepartments} placeholder={'Select Departments'}
                        />
                    </div>
                    <div className={`flex gap-[80px] w-full`}>
                        <Selector selectorWidth={'500px'} label={'Country'} options={countries}
                                  value={country} onChange={setCountry} placeholder={'Select Country'}  />
                        <Selector selectorWidth={'500px'} label={'Status'} options={statuses}
                                  value={status} onChange={setStatus} placeholder={'Select Status'}  />
                    </div>

                    </div>


            </div>

            <div className={`flex justify-end w-full gap-[20px]`}>
                {hasChanges && <Button buttonWidth={'100px'} onClick={handleUndo}>Undo</Button>}

                <Button buttonWidth={'200px'} onClick={handleSave} disabled={!hasChanges}>Save</Button>
            </div>




        </div>
    );
};

export default EditUsers;