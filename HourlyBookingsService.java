package com.example.demo.Service;

import com.example.demo.Controller.HourlyBooking;
import com.example.demo.DatabaseDOA.BookingDB;
import com.example.demo.DatabaseDOA.DBoperation;
import com.example.demo.Util.Codes;

import static java.lang.System.out;

public class HourlyBookingsService {

    public String processBooking(HourlyBooking booking){

        System.out.println(booking);
        System.out.println(booking.getName());

        if(booking.getName() == null || booking.getName().trim().isEmpty() ||
                booking.getEmail() == null || booking.getEmail().trim().isEmpty()) {

            return "NO_INPUT";
        }

        BookingDB db = new BookingDB();

        boolean userExists = db.isUserExists(booking.getEmail());

        if(!userExists){
            return "USER_NOT_FOUND";
        }

        int result = db.insertBookingInfo(booking);

        if(result > 0){
            boolean seatBooked = db.decrementNumSeats(booking.getCount(),booking.getPlace());

            return "SEAT_BOOKED";


        }else if(result <=0){
            return "NO_AVAILBALE_SEATS";
        }

        return "BOOKING_FAILED";
    }



}
