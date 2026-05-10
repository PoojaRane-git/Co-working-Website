package com.example.demo.Service;

import com.example.demo.Controller.SignUpServlet;
import com.example.demo.DatabaseDOA.DBoperation;
import com.example.demo.Util.Codes;


public class SignUpService extends SignUpServlet {

    public String Signup(String email,String password,String userType){

        if(email.isEmpty()||password.isEmpty()||userType.isEmpty()){
            return Codes.NO_INPUT;
        }

        DBoperation db= new DBoperation();

        // checlk user exits ?
        boolean isUerExits = db.isUserExists(email,password);
        if(isUerExits){
            return Codes.ACCOUNT_ALREADY_EXISTS;
        }
        else {
            boolean isValid = db.insertData(email, password, userType);
            if (isValid) {
                return Codes.SIGNUP_SUCCESS;
            } else {
                return Codes.SIGNUP_FAILURE;
            }
        }

    }

}
