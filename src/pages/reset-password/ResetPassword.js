
import React, { useEffect, useRef, useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { classNames } from 'primereact/utils';
import { Toast } from 'primereact/toast';
import { EmailService } from '../../services/email.service';
import * as CONSTANTS from '../../Constants';
import ReCAPTCHA from 'react-google-recaptcha';
import { useNavigate ,useSearchParams } from 'react-router-dom';
import { Password } from 'primereact/password';
import { Divider } from 'primereact/divider';


export default function ResetPassword() {

    let emptyPersonne = {        
        email: 	'',
        token: '',
        newPassword : '',
        confirmPassword : ''
      };

  //----------Hooks----------------
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [retourWS, setRetourWS] = useState(null);
  const [tokenCaptcha, setTokenCaptcha] = useState(null);
  const [tokenEmail, setTokenEmail] = useState(null);
  
  const [personne, setPersonne] = useState(emptyPersonne);

  //--Use Ref
  const toast = useRef(null);
  const captchaRef = useRef(null);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
//------Services
const emailService = new EmailService();  


   //-------------USE EFFECT --------------------//
   useEffect(() => {

    //console.log(searchParams.get('token'));


    let _personne = { ...personne };
    _personne[`${'email'}`] = searchParams.get('email');
    _personne[`${'token'}`] = searchParams.get('token');
    setPersonne(_personne);
    

        }, []);

  //----Function de composant
  const onInputChange = (e, name) => {
    const val = (e.target && e.target.value) || '';
    let _personne = { ...personne };
    _personne[`${name}`] = val;

    setPersonne(_personne);
  }


  //-------------Fonction des composant
  const headerPassword = <h6>Pick a password</h6>;
const footerPassword = (
    <React.Fragment>
        <Divider />    
        
    </React.Fragment>
);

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
   
    toast.current.show({severity: "error", summary: "Error", detail: msg,  life: 3000,  });
    captchaRef.current.reset();
  
  }

  const IsValidData = () => {
    const validCaptcha = isValidCaptcha();
    if (personne.newPassword  &&  personne.newPassword !== '' && personne.confirmPassword && personne.confirmPassword !== '' && validCaptcha)
    {
        return true;
    }
    else
    {
        return false;
    }
  
  
  }

  const IsValidUrl = () => {
   
    if (personne.token  &&  personne.token !== '' && personne.email && personne.email !== '' )
    {
        return true;
    }
    else
    {
        return false;
    }
  
  
  }

    // ----------------------------------------------//
    // ---------------Réinit Pwd-----//
    // ---------------------------------------------//

    const handleInitPwd = async () => {
        setSubmitted(true);
        setRetourWS(null);
        
        const token = captchaRef.current.getValue();

        if(IsValidUrl()) 
        {
            if (IsValidData()) 
            {
               const validCaptcha = await CheckCaptcha(token)
               .then( 
                res => {
                
                  if (res && res.success === false) 
                  {
                    ShowMessageError('Captcha error !')
                  } 
                  else //Captcha valid
                  {
                      //Call backend
                      const retour = emailService.ResetPassword(personne).then ( res => {
                        console.log(res);
                        setRetourWS(res);
                      })
                      .catch(error => {
                        ShowMessageError('Erreur de modification !');
                        console.log(error.response.data);
                        setRetourWS(error.response.data);
    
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
            ShowMessageError('Données manquantes  !');
        }
        }
        else  // URL not valid
        {
            ShowMessageError('URL non valid !');
        }
        
         
    }

  //-----------HTML -------------------------//
  return (
    <div>
<div className="grid">
        <div className="col-12">
          {/* --------------------Line mot de passe-----------------   */}
              <div className="field col-12 md:col-4 mt-2" style={{paddingBlock:"10px"}}>
              {(!retourWS || (retourWS && !retourWS.isSuccess))  &&
                <label htmlFor="email" style={{fontSize:" larger"}}>Saisir un nouveau mot de passe : </label>}
              </div>
              <div className="field col-12 md:col-4 " style={{paddingBlock:"5px" }}>
              { (!retourWS || (retourWS && !retourWS.isSuccess))  &&
                 <Password value={personne.newPassword} name="newPassword" required onChange={(e) => onInputChange(e, 'newPassword')}
                 header={headerPassword} footer={footerPassword} toggleMask   />}
                {submitted && !personne.newPassword && <small className="p-invalid" style={{color : 'red'}}>Mot de passe est obligatoire !</small>}
    

              </div>
              <div className="field col-12 md:col-4">
                {/* --------vide----------   */}
              </div>
              {/* --------------------Line confirme mot de passe-----------------   */}
              <div className="field col-12 md:col-4 mt-2" style={{paddingBlock:"5px"}}>
             { (!retourWS || (retourWS && !retourWS.isSuccess))  &&
                <label htmlFor="email" style={{fontSize:" larger"}}>Confirmer le mot de passe : </label>}
              </div>
              <div className="field col-12 md:col-4 " style={{paddingBlock:"5px" }}>
               {(!retourWS || (retourWS && !retourWS.isSuccess))  && 
                <Password value={personne.confirmPassword} name="confirmPassword" required onChange={(e) => onInputChange(e, 'confirmPassword')}
                 header={headerPassword} footer={footerPassword} toggleMask    />}
                {submitted && !personne.confirmPassword && <small className="p-invalid" style={{color : 'red'}}>Corfirmation du Mot de passe est obligatoire !</small>}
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
  )
}
