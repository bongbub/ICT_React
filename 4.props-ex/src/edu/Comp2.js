import React from 'react';
import CompanyInfo from './sub/ComponyInfo'     // subPage
import { company } from './data/company'


const Comp2 = () => {
    return (
        <div className="comp comp2">
            <h3>회사정보</h3>
            <CompanyInfo com={company} />
        </div>
    );
};

export default Comp2;