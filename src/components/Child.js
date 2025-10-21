import React from 'react'
import GrantChild from './GrantChild'

const Child = ({childInfo,grantChildInfo}) => {
    return (
        <>
            <div>
                <p> {childInfo}</p>
<GrantChild grantChildInfo={grantChildInfo}/>
            </div>
        </>
    )
}

export default Child