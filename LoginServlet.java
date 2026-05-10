package com.example.demo.Controller;

import com.example.demo.Service.LoginService;
import com.example.demo.Util.Codes;
import com.example.demo.Util.User;
import jakarta.servlet.*;
import jakarta.servlet.http.*;

import java.io.IOException;
import java.io.PrintWriter;
import com.fasterxml.jackson.databind.ObjectMapper;

public class LoginServlet extends HttpServlet {

    // ✅ Reusable CORS method
    private void setCors(HttpServletResponse response) {
        response.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
        response.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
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

        System.out.println("DO POST HIT");

        setCors(response);
        response.setContentType("application/json;charset=UTF-8");

        PrintWriter out = response.getWriter();

        try {
            ObjectMapper mapper = new ObjectMapper();

            // JSON → Java
            User user = mapper.readValue(request.getReader(), User.class);

            String email = user.email;
            String password = user.password;

            // business logic
            LoginService service = new LoginService();

            String result = service.login(email, password);

            out.print(result);


        } catch (Exception e) {
            e.printStackTrace();
            out.print(Codes.LOGIN_FAILURE);
        }
    }
}