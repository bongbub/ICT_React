import React from 'react';
import { student } from './data/student';
import StudentInfo from './sub/StudentInfo';


const Comp1 = () => {
    return (
        <div className='comp comp1'>
            {/* 파라미터 (매개변수)를 자식 컴포넌트에 넘기는 방법  */}
            {/* 여기서 넘기는 값은 props로 받는다.   stu = 키 */}
            <StudentInfo stu={student} />
        </div>
    );
};

export default Comp1;