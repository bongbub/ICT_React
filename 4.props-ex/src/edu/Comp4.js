import React from 'react';
import StudentInfo_maps from './sub/StudentInfo_maps'
import { students } from './data/students'

const Comp4 = () => {
    return (
        <div className='comp comp4'>
            <h3>유저정보들</h3>
            {/* 파라미터(매개변수)를 자식 컴포넌트에 넘기는 방법 */}
            {/* StudentInfo_maps 생성, stu={복수건 데이터 students} */}
            <StudentInfo_maps stu={students} />
        </div>
    );
};

export default Comp4;