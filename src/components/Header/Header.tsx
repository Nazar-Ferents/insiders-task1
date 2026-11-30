import {NavLink} from "react-router-dom";

const Header = () => {
    return (
        <div>
           <NavLink to={'/editUsers'}>Edit Users</NavLink>
           <NavLink to={'/'}>Users</NavLink>
        </div>
    );
};

export default Header;