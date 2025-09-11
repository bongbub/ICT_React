import React from 'react';
import { Link } from 'react-router-dom';        // npm install react-router-dom     ==> package.json에 자동 추가됨

const Header = () => {
    return (
        <div className="header">
            <Link to='/'>Home</Link>
            <Link to='/Comp1'>Comp1</Link>
            <Link to='/Comp2'>Comp2</Link>
            <Link to='/Comp3'>Comp3</Link>
            <Link to='/Comp4'>Comp4</Link>
        </div>
    );
};

export default Header;