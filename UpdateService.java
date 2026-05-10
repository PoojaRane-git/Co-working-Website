package com.example.demo.Service;

import com.example.demo.DatabaseDOA.DBoperation;
import com.example.demo.Util.Codes;

public class UpdateService {

    public String updatePassword(String email, String newPassword,String password) {

        if (email == null || email.isEmpty() ||
                password == null || password.isEmpty() ||
                newPassword == null || newPassword.isEmpty()) {

            return Codes.NO_INPUT;
        }

        if (newPassword.length() < 6) {
            return Codes.INVALID_PASSWORD_FORMAT;
        }
        DBoperation db = new DBoperation();

        boolean isValid = db.isUserExists(email, password);

        if (!isValid) {
            return Codes.INVALID_PASSOWRD;
        }

        boolean updated = db.updateUserData(email, newPassword);

        if (updated) {
            return Codes.PASSWORD_UPDATED;
        } else {
            return Codes.UPDATION_FALIED;
        }
    }
}