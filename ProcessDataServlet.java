package com.example.demo.Controller;

import com.example.demo.Service.ProcessDataService;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

public class ProcessDataServlet extends HttpServlet {

        private void setCors(HttpServletResponse response) {
            response.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
            response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
            response.setHeader("Access-Control-Allow-Headers", "Content-Type");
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
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        processRequest(request, response);
    }   

       @Override
        protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        processRequest(request, response);
        }

        protected void processRequest(HttpServletRequest request, HttpServletResponse response)
                throws ServletException, IOException {
            setCors(response);
            response.setContentType("application/json");
            response.setCharacterEncoding("UTF-8");

            PrintWriter out = response.getWriter();

            try
            {
             // this will only send data ....
                ProcessDataService processDataService = new ProcessDataService();
                 List<Place> places = processDataService.getPlaceData();

                ObjectMapper mapper = new ObjectMapper();

                // convert list to json
                String json = mapper.writeValueAsString(places);
                out.print(json);
                System.out.println(json);
                

            }catch (Exception e){
                e.printStackTrace();
            }




        }


        }





