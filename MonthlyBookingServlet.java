package com.example.demo.Controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.io.PrintWriter;

public class MonthlyBookingServlet extends HttpServlet {
        private void setCors(HttpServletResponse response) {
            response.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
            response.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
            response.setHeader("Access-Control-Allow-Headers", "Content-Type");
            response.setHeader("Access-Control-Allow-Credentials", "true");
        }


        @Override
        protected void doOptions(HttpServletRequest request, HttpServletResponse response)
                throws ServletException, IOException {

            setCors(response);
            response.setStatus(HttpServletResponse.SC_OK);
        }

        @Override
        protected void doPost(HttpServletRequest request, HttpServletResponse response)
                throws ServletException, IOException {

            System.out.println("DO POST HIT");

            setCors(response);
            response.setContentType("application/json;charset=UTF-8");

            PrintWriter out = response.getWriter();

            try {
                ObjectMapper mapper = new ObjectMapper();

                // JSON → Java
                HourlyBooking booking = mapper.readValue(request.getReader(), HourlyBooking.class);
                System.out.println("booking: " + booking); // this is java object

                HourlyBookingsService hourlyBookingsService = new HourlyBookingsService();
                String result = hourlyBookingsService.processBooking(booking);
                out.print(result);



            } catch (Exception e) {
                e.printStackTrace();
            }
        }
    }

}
