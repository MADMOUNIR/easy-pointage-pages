import React, { Component } from 'react';
import axios from 'axios';
import * as CONSTANTS from '../Constants';
import { format } from 'react-string-format';

export  class EmailService  {

  
  
  //Forgot message service
    ForgotPassword =  async function (email)
  {
    let url= format(CONSTANTS.URL_FORGOT_PWD , email  ) ;  
    try 
    {
    
        const resp = await axios.post(url );
      
        return resp.data;
    }
   
   catch (error)
   {
    
    return 'NOK';
   }
  }

//---Check Captcha
  CheckCaptcha =  async function (token)
  {
    let url= format(CONSTANTS.URL_ENTREPRISE_CAPTCHA ,token ) ;
    const resp = await axios.post(url );
    return resp.data;

  }

  //Reset Password
  ResetPassword =  async function (resetObj)
  {
    let url= CONSTANTS.URL_RESET_PWD   ;
    const resp = await axios.post(url , resetObj );
    return resp.data;

  }
 
}
