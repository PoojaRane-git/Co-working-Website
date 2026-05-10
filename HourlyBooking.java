package com.example.demo.Util;

public class HourlyBooking {

    private String name;
    private String phone;
    private String email;
    private String fromTime;
    private String toTime;
    private String selectedDate;
    private String place;
    private int count;
    private double Amount;
    

    // ✅ VERY IMPORTANT: getters & setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getFromTime() { return fromTime; }
    public void setFromTime(String fromTime) { this.fromTime = fromTime; }

    public String getToTime() { return toTime; }
    public void setToTime(String toTime) { this.toTime = toTime; }

    public String getSelectedDate() { return selectedDate; }
    public void setSelectedDate(String selectedDate) { this.selectedDate = selectedDate; }

    public String getPlace() { return place; }
    public void setPlace(String place) { this.place = place; }

    public int getCount() { return count; }
    public void setCount(int count) { this.count = count; }

    public double getAmount() { return Amount; }
    public void setAmount(double Amount) { this.Amount = Amount; }
}