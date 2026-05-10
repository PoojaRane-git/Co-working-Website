package com.example.demo.Controller;

public class Place {

    private int id;
    private String place;
    private int hourlyPrice;
    private int monthlyPrice;
    private String image;
    private String description;

    // default constructor (IMPORTANT for JSON mapping)
    public Place() {}

    // parameterized constructor
    public Place(String place, int hourlyPrice, int monthlyPrice, String image,String description) {
        this.place = place;
        this.hourlyPrice = hourlyPrice;
        this.monthlyPrice = monthlyPrice;
        this.image = image;
        this.description = description;
    }

    // setters
    public void setId(int id) {
        this.id = id;
    }

    public void setPlace(String place) {
        this.place = place;
    }

    public void setHourlyPrice(int hourlyPrice) {
        this.hourlyPrice = hourlyPrice;
    }

    public void setMonthlyPrice(int monthlyPrice) {
        this.monthlyPrice = monthlyPrice;
    }

    public void setImage(String image) {
        this.image = image;
    }
    public void setDescription(String description) {
        this.description = description;
    }

    // getters
    public int getId() {
        return id;
    }

    public String getPlace() {
        return place;
    }

    public int getHourlyPrice() {
        return hourlyPrice;
    }

    public int getMonthlyPrice() {
        return monthlyPrice;
    }

    public String getImage() {
        return image;
    }
    public String getDescription() {return description;}
}