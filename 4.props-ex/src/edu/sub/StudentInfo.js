import React from 'react';

const StudentInfo = (props) => {


    // 구조분해 할당 방식
    const { name, age, addr } = props.stu;       // 중복부분을 중괄호 내에 넣고 지운다.


    // const name = props.stu.name;
    // const age = props.stu.age;
    // const addr = props.stu.addr;

    return (
        <div>
            <h3>학생정보</h3>
            <br></br>
            <p>이름 : {name}</p>
            <p>나이 : {age}</p>
            <p>주소 : {addr}</p>
        </div>
    );
};

export default StudentInfo;