package com.example.demo.DatabaseDOA;

import java.sql.*;

public class DBoperation {

    ConnectDB db = new ConnectDB();

    // ✅ INSERT
    public boolean insertData(String email, String password,String userType) {

        String sql = "INSERT INTO student(email, password,userType) VALUES (?, ?,?)";

        try (Connection con = db.getConnection();
             PreparedStatement pst = con.prepareStatement(sql)) {

            pst.setString(1, email);
            pst.setString(2, password);
            pst.setString(3,userType);

            int rows = pst.executeUpdate();
            return rows > 0;

        } catch (SQLException e) {
            System.err.println(e);
            return false;
        }
    }

    public boolean checkLogin(String email, String password) {
        System.out.println("In-db"+password);
        System.out.println(email);
        String sql = "SELECT * FROM student WHERE email=? AND password=?";

        try (Connection con = db.getConnection();
             PreparedStatement pst = con.prepareStatement(sql)) {

            pst.setString(1, email);
            pst.setString(2, password);

            try (ResultSet rs = pst.executeQuery()) {
                return rs.next();
            }

        } catch (SQLException e) {
            System.err.println(e);
            return false;
        }
    }


        public boolean isUserExists(String email, String password) {

            String sql = "SELECT * FROM student WHERE email=? AND password=?";

            try (Connection con = new ConnectDB().getConnection();
                 PreparedStatement pst = con.prepareStatement(sql)) {

                pst.setString(1, email);
                pst.setString(2, password);

                ResultSet rs = pst.executeQuery();
                return rs.next();

            } catch (Exception e) {
                e.printStackTrace();
                return false;
            }
        }

    public boolean updateUserData(String email, String newPassword) {

        String sql = "UPDATE student SET password=? WHERE email=?";

        try (Connection con = db.getConnection();
             PreparedStatement pst = con.prepareStatement(sql)) {

            pst.setString(1, newPassword);
            pst.setString(2, email);

            int rows = pst.executeUpdate();
            return rows > 0;

        } catch (SQLException e) {
            e.printStackTrace();
            return false;
        }
    }
    }
