import { useEffect, useState } from "react";


function UseEffect1() {

    const [data, setData] = useState(0);       // data는 상태변수, 초기값 0

    // 실행시점 : 
    // (1) UseEffect1() 함수가 최초 실행될 때(마운트 될 때)
    useEffect(() => {       // useEffect( [익명함수 function 생략]() => {   ...    })       -> 화살표함수 arrow function 
        console.log("랜더링 될때마다 실행됨");
    });

    return (
        <div>
            <h3> UseEffect1 </h3>
            <h3> 데이터 : {data} </h3>
            <button
                onClick={() => {
                    setData(data + 1);
                }}
            >더하기
            </button>
        </div >
    )
}

export default UseEffect1;