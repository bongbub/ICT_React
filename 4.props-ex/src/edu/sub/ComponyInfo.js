import React from 'react';

const ComponyInfo = (props) => {

    const { comname, comday, comloc, comperson } = props.com

    return (
        <div>
            <h3>회사정보 정보</h3>
            <br></br>
            <p>회사명 : {comname}</p>
            <p>회사건립 : {comday}</p>
            <p>회사위치 : {comloc}</p>
            <p>사원수 : {comperson}</p>
        </div>
    );
};

export default ComponyInfo;