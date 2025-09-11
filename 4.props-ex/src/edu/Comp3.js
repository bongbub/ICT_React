import React from 'react';
import ProjectInfo from './sub/ProjectInfo'
import { project } from './data/project'

const Comp3 = () => {
    return (
        <div className='comp comp3'>
            <h3>플젝 정보</h3>
            <ProjectInfo pj={project} />
        </div>
    );
};

export default Comp3;