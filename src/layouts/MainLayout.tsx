import {Outlet} from "react-router-dom";
import Header from "../components/Header/Header.tsx";



const MainLayout = () => {
    return (
        <div className={'flex flex-col items-center w-full min-h-screen '}>
            <Header/>

            <main className={`flex flex-col my-[80px] mx-[20px] border  
            border-[#000000]  w-full max-w-[1240px] min-h-[768px] 
             `}>
            <Outlet/>

            </main>
        </div>
    );
};

export default MainLayout;