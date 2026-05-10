package com.example.demo.Controller;

import com.example.demo.Service.SignUpService;
import com.example.demo.Util.User;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.io.PrintWriter;

public class SignUpServlet extends HttpServlet {

    private void setCors(HttpServletResponse response) {
        response.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
        response.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        response.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
        response.setHeader("Access-Control-Allow-Headers", "*");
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

        processRequest(request, response);
    }
    protected void processRequest(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setContentType("text/html;charset=UTF-8");
        PrintWriter out = response.getWriter();

        try {
            System.out.println("DO POST HIT");
            ObjectMapper mapper = new ObjectMapper();

            // JSON → Java
            User user = mapper.readValue(request.getReader(), User.class);


            String email = user.email.trim();
            String password = user.password.trim();
            String userType = user.userType.trim();

            System.out.println("EMAIL: " + email);
            System.out.println("PASSWORD: " + password);
            System.out.println("UserTYpe" + userType);


             // SignUpService
            SignUpService sign = new SignUpService();

            String result = sign.Signup(email,password,userType);

            out.print(result);


        } catch (Exception e) {
            e.printStackTrace();
            out.print("SERVER_ERROR");
        }
        /* TODO output your page here. You may use following sample code. */


    }
}
