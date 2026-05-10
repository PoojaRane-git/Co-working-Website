package com.example.demo.Util;

public class User {
    public String email;
    public String password;
    public String newPassword;
    public String userType;

    // DEFAULT CONSTRUCTOR (IMPORTANT)
    public User() {
    }
    public User(String email, String userType) {
        this.email = email;
        this.userType = userType;
    }

    public String getEmail() {
        return email;
    }

    public String getUserType() {
        return userType;
    }
}