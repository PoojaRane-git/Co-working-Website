package com.example.demo.DatabaseDOA;

import java.sql.*;

public class ConnectDB {

    private String url = "jdbc:mysql://localhost:3306/student"; // ✅ add DB name
    private String user = "root";
    private String password = "root";

    public Connection getConnection() {
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
            return DriverManager.getConnection(url, user, password); // ✅ return directly
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }
}