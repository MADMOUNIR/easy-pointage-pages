


// ---------------URL CALL WEB API LOCAL
//export const URL_BACKEND = "https://localhost:5001/api/";
//dev
export const URL_BACKEND = "https://pointageapiv220220605210805.azurewebsites.net/api/";
//Prod
//export const URL_BACKEND = "https://pointageprodmr.azurewebsites.net/api/";
//export const ENV = "PROD";
export const TOKEN_NAME = "ezp_Token";
export const TOKEN_USER_NAME = "ezp_user";
//URL LOGIN LOCAL
export const URL_APP = "https://www.izy-check.com/dev/";
//URL LOGIN DEV
//export const URL_APP = "https://www.izy-check.com/web/";
//URL LOGIN PROD
//export const URL_APP = "https://www.izy-check.com/web/";

export const URL_APP_PAGES = "https://www.izy-check.com/web/";




//URL RESET PASSWORD

export const URL_EXIST_USER_EMAIL = `${URL_BACKEND}Personne/ExistUser?username={0}&email={1}`;
export const URL_FORGOT_PWD = `${URL_BACKEND}User/ForgetPassword?email={0}`;
export const URL_RESET_PWD = `${URL_BACKEND}User/ResetPassword`;





//-----------------LABEL et MESSAGES
export const MSG_ERROR_LOGIN =" : User name or password wrong !" ;
export const MSG_CONFIRM_DELETE ="Etes vous sûre de vouloir supprimer " ;




//------------COMMUN
export const URL_ENTREPRISE_CAPTCHA = `${URL_BACKEND}Entreprise/Captcha?token={0}`;

//----recaptcha
export const REACT_APP_SECRET_KEY = "6LeoNhkkAAAAAOdmVQZTOxPVZx-idgbtZSjWcbXC"
export const REACT_APP_SITE_KEY = "6LeoNhkkAAAAAJ6U09la24ttuvbFrB553p_ZmfJd"
