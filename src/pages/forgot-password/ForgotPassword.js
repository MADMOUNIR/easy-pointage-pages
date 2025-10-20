import React, { useRef, useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { classNames } from 'primereact/utils';
import { Toast } from 'primereact/toast';
import { Toolbar } from 'primereact/toolbar';
import { EmailService } from '../../services/email.service';
import * as CONSTANTS from '../../Constants';
import ReCAPTCHA from 'react-google-recaptcha';
import { useNavigate } from 'react-router-dom';



export  function ForgotPassword() {
//Hooks
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [retourWS, setRetourWS] = useState(null);
  const [tokenCaptcha, setTokenCaptcha] = useState(null);
  //--Use Ref
  const toast = useRef(null);
  const captchaRef = useRef(null);
  const navigate = useNavigate();
  
//------Services
const emailService = new EmailService();  

  //----Function de composant
  const onInputChange = (e, name) => {
    let val = (e.target && e.target.value) || '';
    setEmail(val);   
  }


///--Fonction de vérifivation des données

const IsValidData = () => {
  const validCaptcha = isValidCaptcha();
  if (email  && email !== '' &&  isValidEmail(email) && validCaptcha)
  {
      return true;
  }
  else
  {
      return false;
  }


}
const isValidEmail = (email) => {
  if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(email)) {
      //const msg = 'Invalid email address. E.g. example@email.com';
    
      return false;
  }
  else return true;
}
const isValidCaptcha = () => {

  const token = captchaRef.current.getValue();

  setTokenCaptcha(token);
  if(token && token !== '' ) return true;
  else return false;


}

const  CheckCaptcha =async  (token) => {
  const retour = await emailService.CheckCaptcha(token);
  return retour ;
}

const ShowMessageError = (msg) => {
  console.log(msg);
  toast.current.show({severity: "error", summary: "Error", detail: msg,  life: 3000,  });
  captchaRef.current.reset();

}

    // ----------------------------------------------//
    // ---------------Réinit Pwd-----//
    // ---------------------------------------------//

    const handleInitPwd = async () => {
      setSubmitted(true);
      setRetourWS(null);
      const token = captchaRef.current.getValue();
      
        if (IsValidData()) 
        {
           const validCaptcha = await CheckCaptcha(token)
           .then( 
            res => {
              console.log(res);
              if (res && res.success === false) 
              {
                ShowMessageError('Captcha error !')
              } 
              else //Captcha valid
              {
                  const retour = emailService.ForgotPassword(email).then ( res => {
                    console.log(res);
                    setRetourWS(res);
                  })
                  .catch(error => {
                    ShowMessageError('Email not found !');

                  })
                  
                 
              }

            }
           )
           .catch(error => {
            ShowMessageError('Captcha error !');
           }) ;
          
     } 
    else 
    {
      console.log("enter correct email !");
      captchaRef.current.reset();
      toast.current.show({
        severity: "error",
        summary: "Error",
        detail: "Email invalid  !",
        life: 1000,
      });
    }
  }
      
    

  const boutonSubmit = () => {
    return (
        <React.Fragment>
            <Button label="Réinitialiser votre mot de passe" icon="pi pi-undo"  className="p-button-primary mr-2"  onClick={handleInitPwd}  />
        </React.Fragment>
    )
}

//----Fonction de navigation



  return (
    <div>
      <div className="grid">
        <div className="col-12">
          {/* --------------------Line Nom de l'entreprise-----------------   */}
              <div className="field col-12 md:col-4 mt-2" style={{paddingBlock:"10px"}}>
              <label htmlFor="email" style={{fontSize:" x-large"}}>Saisir votre email : </label>
              </div>
              <div className="field col-12 md:col-4 " style={{paddingBlock:"20px" }}>
               
                <InputText
                  id="email"
                  value={email}
                  onChange={(e) => onInputChange(e, "email")}
                  required
                  autoFocus
                  style={{width : "25%"}}
                  placeholder="exemple@mail.com"
                  disabled={retourWS && retourWS.isSuccess}
                  className={classNames({ "p-invalid": submitted && (!email ||  !isValidEmail(email)) })}
                />
                {submitted && !email && (<small className="p-invalid" style={{ color: "red" }}>&nbsp; Email est obligatoire. </small> )}
                {submitted && email && !isValidEmail(email) && (<small className="p-invalid" style={{ color: "red" }}>&nbsp;Email invalid </small> )}
               
              </div>
              <div className="field col-12 md:col-4">
                {/* --------vide----------   */}
              </div>
              
             
                  
              {/* --------------------Line Recaptcha----------------   */}
                    <div className="field col-12 md:col-3">
                      {/* --------vide----------   */}
                      </div>
                    <div className="field col-12 md:col-5" style={{paddingBlock:"5px" ,  display: "-webkit-inline-box"}}>
                   
                    {(!retourWS || (retourWS && !retourWS.isSuccess)) && 
                    <ReCAPTCHA sitekey={CONSTANTS.REACT_APP_SITE_KEY} ref={captchaRef} />}
                    {submitted && !tokenCaptcha && (!retourWS || (retourWS && !retourWS.isSuccess)) &&  <small className="p-invalid" style={{color : 'red'}}>captcha Invalid !</small>}
                    
                    
                    </div>
                    <div className="field col-12 md:col-4">
                      {/* --------vide----------   */}
                    </div>


               {/* --------------------Line Submit-----------------   */}         
             <div className="field col-12 md:col-3">
                {/* --------vide----------   */}
                </div>
              <div className="field col-12 md:col-5" style={{paddingBlock:"5px"}}>
              <Toast ref={toast} />
              { (!retourWS || (retourWS && !retourWS.isSuccess))  && 
              <Button label="Réinitialiser votre mot de passe" icon="pi pi-undo" disabled={retourWS && retourWS.isSuccess} 
               className="p-button-primary mr-2"  onClick={handleInitPwd}  />}
              
              </div>
              <div className="field col-12 md:col-4">
                {/* --------vide----------   */}
              </div>

               
               {/* --------------------Line retour WS-----------------   */}         
                <div className="field col-12 md:col-3">
                {/* --------vide----------   */}
                </div>
              <div className="field col-12 md:col-5" style={{paddingBlock:"5px"}}>              
              {retourWS && !retourWS.isSuccess  && (<p className="p-invalid" style={{ color: "red" , fontSize : "large"}}> {retourWS.message}</p> )}
              {retourWS && retourWS.isSuccess  && (<p className="p-invalid" style={{ color: "green" ,fontSize : "large" }}> {retourWS.message}</p> )}
              </div>
              <div className="field col-12 md:col-4">
                {/* --------vide----------   */}
              </div>

               
               {/* --------------------Line GO TO IZY CHECK login----------------   */}         
               <div className="field col-12 md:col-3">
                {/* --------vide----------   */}
                </div>
              <div className="field col-12 md:col-5" style={{paddingBlock:"5px"}}>              
              {retourWS && retourWS.isSuccess  && <a href={CONSTANTS.URL_APP} className='btn-login'>Go to Login IZI Check !</a>}
              </div>
              <div className="field col-12 md:col-4">
                {/* --------vide----------   */}
              </div>
            
        </div>
      </div>

     

    </div>
  );
}
