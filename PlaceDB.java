package com.example.demo.DatabaseDOA;

import com.example.demo.Controller.Place;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.List;

public class PlaceDB {
    ConnectDB db = new ConnectDB();
    List<Place> list = new ArrayList<>();


    public List<Place> getPlaces() {
        String sql = "SELECT id,place,hourly_price,monthly_price,image,description from places";

        try (Connection con = db.getConnection();
             PreparedStatement pst = con.prepareStatement(sql)) {
              ResultSet rs = pst.executeQuery();

              while(rs.next()){
                 // set values into place class.
                  Place place = new Place();

                  place.setId(rs.getInt("id"));
                  place.setPlace(rs.getString("place"));
                  place.setHourlyPrice(rs.getInt("hourly_price"));
                  place.setMonthlyPrice(rs.getInt("monthly_price"));
                  place.setImage(rs.getString("image"));
                  place.setDescription(rs.getString("description"));
                  System.out.println(place);

                  list.add(place);
                      // ├── index 0 → Place object (row 1)
                      // ├── index 1 → Place object (row 2)/
                      // / ├── index 2 → Place object (row 3
              }

        } catch (Exception e) {
            throw new RuntimeException(e);
        }
         return list;

    }

}
