package com.example.demo.Service;

import com.example.demo.Util.Codes;
import com.example.demo.Controller.LoginServlet;
import com.example.demo.DatabaseDOA.DBoperation;
import com.example.demo.Util.User;

import java.util.List;

import static java.lang.System.out;

public class LoginService extends LoginServlet {

    public String login(String email, String password) {


        if (email == null || email.isEmpty() ||
                password == null || password.isEmpty()) {
            return Codes.NO_INPUT;
        }

        DBoperation dao = new DBoperation();
        System.out.println("In-loginService"+password);
        System.out.println(email);
        boolean isValid = dao.checkLogin(email,password);
        out.println(isValid);

        if (isValid) {

         return Codes.LOGIN_SUCCESS;
        } else {
            return Codes.LOGIN_FAILURE;
        }
    }
}