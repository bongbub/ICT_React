import React from 'react';
import StudentInfo from './StudentInfo';
import { students } from '../data/students';

const StudentInfo_maps = (props) => {


    // 구조분해 할당 방식
    const { name, age, addr } = props.stu;       // 중복부분을 중괄호 내에 넣고 지운다.

    return (
        <div className='comp comp4'>
            {
                // students에 3건의 데이터가 있음 -> 1건씩 읽어서 StudentInfo 하위 컴포넌트에 전달
                students.map(s => (    // s 엔 각 데이터들이 순서대로 들어옴 (순회)
                    <StudentInfo stu={s} />
                ))
            }
        </div>
    );
};

export default StudentInfo_maps;