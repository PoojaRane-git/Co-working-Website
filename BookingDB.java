package com.example.demo.DatabaseDOA;


import com.example.demo.Controller.HourlyBooking;

import java.sql.*;

public class BookingDB {

    public int insertBookingInfo(HourlyBooking booking){

        ConnectDB db = new ConnectDB();

        String sql ="insert into hourly_bookings (name,phone,email,booking_date,from_time,to_time,place,count) values (?,?,?,?,?,?,?,?)";
        try{
            Connection con = db.getConnection();
            PreparedStatement pst = con.prepareStatement(sql);

                pst.setString(1, booking.getName());
                pst.setString(2, booking.getPhone());
                pst.setString(3,booking.getEmail());
                pst.setString(4,booking.getSelectedDate());
                pst.setString(5,booking.getFromTime());
                pst.setString(6,booking.getToTime());
                pst.setString(7,booking.getPlace());
                pst.setInt(8,booking.getCount());

                int rows = pst.executeUpdate();
                return rows;

        }catch(Exception e){
            e.printStackTrace();
            return 0;
        }
    }

    // check booking
    public boolean isUserExists(String email) {

        String sql = "SELECT email FROM student WHERE email=?";

        try (Connection con = new ConnectDB().getConnection();
             PreparedStatement pst = con.prepareStatement(sql)) {

            pst.setString(1, email);

            ResultSet rs = pst.executeQuery();
            return rs.next();

        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }
    // decrement number of seats -- remaining..
    // 
    public boolean decrementNumSeats(int count, String place) {

        try (Connection con = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/student", "root", "root")) {

            // Step 1: Read current available spaces
            PreparedStatement ps = con.prepareStatement(
                    "SELECT available_spaces FROM places WHERE place = ?");
            ps.setString(1, place);

            ResultSet rs = ps.executeQuery();

            if (rs.next()) {
                int available = rs.getInt("available_spaces");

                // Not enough seats → return false
                if (available < count) {
                    return false;
                }

                int newSeats = available - count;

                // Step 2: Update with decremented value
                PreparedStatement updatePs = con.prepareStatement(
                        "UPDATE places SET available_spaces = ? WHERE place = ?");
                updatePs.setInt(1, newSeats);
                updatePs.setString(2, place);
                updatePs.executeUpdate();


            }

            return true; // ✅ Success

        } catch (Exception e) {
            e.printStackTrace();
            return false; // ✅ Failure
        }
    }


}
