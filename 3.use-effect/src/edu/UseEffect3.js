import { useEffect, useState } from "react";


function UseEffect3() {

    const [data, setData] = useState(0);        // data는 상태변수, 초기값 0
    const [search, setSearch] = useState(0);


    const download = () => {
        let downloadData = 5;
        setData(downloadData)
    }

    // 실행시점 : 
    // (3) 검색 search가 dependency list에 추가되었을 때 
    //          search에 의존해서 useEffect() 함수가 search를 실행함
    // 처음 마운트 시점에 useEffect() 실행, search 버튼 클릭시, search에 의존해서 useEffect() 실행 => 2번 실행
    useEffect(() => {
        console.log("검색하기 실행됨!");
        download();

        // dependency 리스트의 두 번째 인자에 [search]추가, search 에 의존 
        // useEffect() 함수가 search를 실행
    }, [search]);     // [search] 추가

    return (
        <div>
            <h3> UseEffect3 </h3>
            <br></br>
            <h3>search : {search}</h3>

            <button onClick={() => {        // 초기값 0 => 클릭시 "검색하기 실행됨!" 출력, search 변수가 2로 바뀌고 data변수도 5로 초기화
                setSearch(2);
            }}>
                검색하기
            </button>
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

export default UseEffect3;