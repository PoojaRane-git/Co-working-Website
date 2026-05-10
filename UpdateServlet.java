package com.example.demo.Controller;

import com.example.demo.Service.UpdateService;
import com.example.demo.Util.Codes;
import com.example.demo.Util.User;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import java.io.IOException;
import java.io.PrintWriter;


public class UpdateServlet extends HttpServlet {

    private void setCors(HttpServletResponse response) {
        response.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
        response.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        response.setHeader("Access-Control-Allow-Headers", "*");
        response.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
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

        setCors(response);
        response.setContentType("application/json");

        PrintWriter out = response.getWriter();

        try {
            ObjectMapper mapper = new ObjectMapper();

            // JSON → Java
            User user = mapper.readValue(request.getReader(), User.class);
             System.out.println("In- try block");
             System.out.println("user"+user);
            String email=user.email;
            String password=user.password;
            String newPassword=user.newPassword;



            UpdateService updatepassword = new UpdateService();
            String result = updatepassword.updatePassword(email,newPassword,password);
            // send resposne
            out.print(result);

      } catch (Exception e) {

            e.printStackTrace();
            out.print(Codes.SERVER_ERROR);
        }
 }
}
