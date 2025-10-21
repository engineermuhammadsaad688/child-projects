import React, { useState } from 'react'
import Child from './Child'

const Parent = () => {
    const [parentInfo, setParentInfo] = useState('parent updated')
    const [childInfo, setChildInfo] = useState('Child updated')
    const [grantChildInfo,setGrantChildInfo]=useState('grand Child updated')


    return (
        <>
            <div className='main'>
                <h2>{parentInfo}</h2>
                <Child childInfo={childInfo} grantChildInfo={grantChildInfo}/>
            </div>
        </>
    )
}

export default Parent