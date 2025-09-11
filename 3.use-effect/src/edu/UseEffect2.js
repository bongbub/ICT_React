import { useEffect, useState } from "react";


function UseEffect2() {

    const [data, setData] = useState(0);       // data는 상태변수, 초기값 0

    // 실행시점 : 
    // (2) 빈 배열[]이 디펜던시 리스트에 추가되었을 때 - 최초 한 번만 실행됨
    useEffect(() => {
        console.log("최초에 한 번만 실행됨");

        // dependency 리스트의 두 번째 인자가 빈리스트[]로 비어있으면 의존하지 않음.
        // useEffect() 함수가 최초 한 번만 실행, 두 번째부터 data 변수는 set에 의해 바뀌지만 useEffect() 함수는 실행하지 않는다.
    }, []);     // 빈 배열[] 추가

    return (
        <div>
            <h3> UseEffect2 </h3>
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

export default UseEffect2;