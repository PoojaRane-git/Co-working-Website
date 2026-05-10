package com.example.demo.Service;

import com.example.demo.Controller.Place;
import com.example.demo.DatabaseDOA.PlaceDB;

import java.util.List;

public class ProcessDataService {

    public List<Place> getPlaceData() {

        PlaceDB db = new PlaceDB();   // create object

        List<Place> places = db.getPlaces();  // call DAO method

        return places; // return data to controller
    }
}