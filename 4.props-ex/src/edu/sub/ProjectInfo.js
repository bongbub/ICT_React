import React from 'react';

const ProjectInfo = (props) => {

    const { subject, teamname, teamcnt, calendar } = props.pj;

    return (
        <div>
            <h3>프로젝트 정보</h3>
            <br></br>
            <p>프로젝트명 : {subject}</p>
            <p>팀이름 : {teamname}</p>
            <p>팀원수 : {teamcnt}</p>
            <p>시작날짜 : {calendar}</p>
        </div>
    );
};

export default ProjectInfo;