package com.example.Solarsmart.Model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "SolarManagement")
public class SolarManagement {

    @Id
    private String id;

    // Login
    private String ownerName;
    private String email;
    private String mobile;

    // Solar Planning
    private String location;
    private double roofArea;
    private double roofLength;
    private double roofWidth;
    private double monthlyBill;
    private double monthlyUnits;
    private int numberOfPanels;

    // Installation
    private String installerName;
    private String installationDate;

    // Warranty
    private String warrantyAvailable;
    private int warrantyYears;
    private String warrantyExpiry;
    private String warrantyCompany;
    private String warrantyId;

    // Service
    private String lastServiceDate;
    private String nextServiceDate;
    private String serviceFrequency;
    private String serviceEngineer;
    private String serviceStatus;

    // Complaint
    private String problemType;
    private String problemDetails;
    private String fixedDate;
    private String fixedDetails;

    // Maintenance
    private String serviceDoneBy;
    private String serviceNotes;
    private String reminderDate;
    private String reminderMessage;
    private String maintenanceNotes;

    // AI Analytics
    private double todayGeneration;
    private double monthlyGeneration;
    private double yearlyGeneration;
    private double monthlySavings;
    private double panelEfficiency;
    private String weatherPrediction;
    private double carbonReduction;

    public SolarManagement() {
    }
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getOwnerName() {
        return ownerName;
    }

    public void setOwnerName(String ownerName) {
        this.ownerName = ownerName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getMobile() {
        return mobile;
    }

    public void setMobile(String mobile) {
        this.mobile = mobile;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public double getRoofArea() {
        return roofArea;
    }

    public void setRoofArea(double roofArea) {
        this.roofArea = roofArea;
    }

    public double getRoofLength() {
        return roofLength;
    }

    public void setRoofLength(double roofLength) {
        this.roofLength = roofLength;
    }

    public double getRoofWidth() {
        return roofWidth;
    }

    public void setRoofWidth(double roofWidth) {
        this.roofWidth = roofWidth;
    }

    public double getMonthlyBill() {
        return monthlyBill;
    }

    public void setMonthlyBill(double monthlyBill) {
        this.monthlyBill = monthlyBill;
    }

    public double getMonthlyUnits() {
        return monthlyUnits;
    }

    public void setMonthlyUnits(double monthlyUnits) {
        this.monthlyUnits = monthlyUnits;
    }

    public int getNumberOfPanels() {
        return numberOfPanels;
    }

    public void setNumberOfPanels(int numberOfPanels) {
        this.numberOfPanels = numberOfPanels;
    }

    public String getInstallerName() {
        return installerName;
    }

    public void setInstallerName(String installerName) {
        this.installerName = installerName;
    }

    public String getInstallationDate() {
        return installationDate;
    }

    public void setInstallationDate(String installationDate) {
        this.installationDate = installationDate;
    }
    public String getWarrantyAvailable() {
        return warrantyAvailable;
    }

    public void setWarrantyAvailable(String warrantyAvailable) {
        this.warrantyAvailable = warrantyAvailable;
    }

    public int getWarrantyYears() {
        return warrantyYears;
    }

    public void setWarrantyYears(int warrantyYears) {
        this.warrantyYears = warrantyYears;
    }

    public String getWarrantyExpiry() {
        return warrantyExpiry;
    }

    public void setWarrantyExpiry(String warrantyExpiry) {
        this.warrantyExpiry = warrantyExpiry;
    }

    public String getWarrantyCompany() {
        return warrantyCompany;
    }

    public void setWarrantyCompany(String warrantyCompany) {
        this.warrantyCompany = warrantyCompany;
    }

    public String getWarrantyId() {
        return warrantyId;
    }

    public void setWarrantyId(String warrantyId) {
        this.warrantyId = warrantyId;
    }

    public String getLastServiceDate() {
        return lastServiceDate;
    }

    public void setLastServiceDate(String lastServiceDate) {
        this.lastServiceDate = lastServiceDate;
    }

    public String getNextServiceDate() {
        return nextServiceDate;
    }

    public void setNextServiceDate(String nextServiceDate) {
        this.nextServiceDate = nextServiceDate;
    }

    public String getServiceFrequency() {
        return serviceFrequency;
    }

    public void setServiceFrequency(String serviceFrequency) {
        this.serviceFrequency = serviceFrequency;
    }

    public String getServiceEngineer() {
        return serviceEngineer;
    }

    public void setServiceEngineer(String serviceEngineer) {
        this.serviceEngineer = serviceEngineer;
    }

    public String getServiceStatus() {
        return serviceStatus;
    }

    public void setServiceStatus(String serviceStatus) {
        this.serviceStatus = serviceStatus;
    }

    public String getProblemType() {
        return problemType;
    }

    public void setProblemType(String problemType) {
        this.problemType = problemType;
    }

    public String getProblemDetails() {
        return problemDetails;
    }

    public void setProblemDetails(String problemDetails) {
        this.problemDetails = problemDetails;
    }

    public String getFixedDate() {
        return fixedDate;
    }

    public void setFixedDate(String fixedDate) {
        this.fixedDate = fixedDate;
    }

    public String getFixedDetails() {
        return fixedDetails;
    }

    public void setFixedDetails(String fixedDetails) {
        this.fixedDetails = fixedDetails;
    }
    public String getServiceDoneBy() {
        return serviceDoneBy;
    }

    public void setServiceDoneBy(String serviceDoneBy) {
        this.serviceDoneBy = serviceDoneBy;
    }

    public String getServiceNotes() {
        return serviceNotes;
    }

    public void setServiceNotes(String serviceNotes) {
        this.serviceNotes = serviceNotes;
    }

    public String getReminderDate() {
        return reminderDate;
    }

    public void setReminderDate(String reminderDate) {
        this.reminderDate = reminderDate;
    }

    public String getReminderMessage() {
        return reminderMessage;
    }

    public void setReminderMessage(String reminderMessage) {
        this.reminderMessage = reminderMessage;
    }

    public String getMaintenanceNotes() {
        return maintenanceNotes;
    }

    public void setMaintenanceNotes(String maintenanceNotes) {
        this.maintenanceNotes = maintenanceNotes;
    }

    public double getTodayGeneration() {
        return todayGeneration;
    }

    public void setTodayGeneration(double todayGeneration) {
        this.todayGeneration = todayGeneration;
    }

    public double getMonthlyGeneration() {
        return monthlyGeneration;
    }

    public void setMonthlyGeneration(double monthlyGeneration) {
        this.monthlyGeneration = monthlyGeneration;
    }

    public double getYearlyGeneration() {
        return yearlyGeneration;
    }

    public void setYearlyGeneration(double yearlyGeneration) {
        this.yearlyGeneration = yearlyGeneration;
    }

    public double getMonthlySavings() {
        return monthlySavings;
    }

    public void setMonthlySavings(double monthlySavings) {
        this.monthlySavings = monthlySavings;
    }

    public double getPanelEfficiency() {
        return panelEfficiency;
    }

    public void setPanelEfficiency(double panelEfficiency) {
        this.panelEfficiency = panelEfficiency;
    }

    public String getWeatherPrediction() {
        return weatherPrediction;
    }

    public void setWeatherPrediction(String weatherPrediction) {
        this.weatherPrediction = weatherPrediction;
    }

    public double getCarbonReduction() {
        return carbonReduction;
    }

    public void setCarbonReduction(double carbonReduction) {
        this.carbonReduction = carbonReduction;
    }
}