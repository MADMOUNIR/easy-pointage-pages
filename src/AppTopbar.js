import React  from 'react';
import { Link } from 'react-router-dom';


export const AppTopbar = (props) => {

    return (
        <div className="layout-topbar">
          
                <img src={'./assets/images/logo5.png'} style={{marginRight :'10px'}}  width={30} height={30}  alt="logo"/>
                <span>IZY Check</span>                

               
        </div>
    );
}
