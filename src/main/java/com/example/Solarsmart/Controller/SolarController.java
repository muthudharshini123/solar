package com.example.Solarsmart.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.Solarsmart.Model.SolarManagement;
import com.example.Solarsmart.Service.SolarService;

@RestController
@CrossOrigin(origins = "*")
public class SolarController {

    @Autowired
    private SolarService service;

    // Save Data
    @PostMapping("/save")
    public SolarManagement saveData(@RequestBody SolarManagement solar) {
        return service.saveData(solar);
    }

    // Get All Data
    @GetMapping("/get")
    public List<SolarManagement> getAllData() {
        return service.getAllData();
    }

    // Get By Id
    @GetMapping("/get/{id}")
    public SolarManagement getById(@PathVariable String id) {
        return service.getById(id);
    }
    @GetMapping("/getByEmail/{email}")
    public List<SolarManagement>
    getByEmail(@PathVariable String email) {
    	return service.getByEmail(email);
    }
    // Update Data
    @PutMapping("/update")
    public SolarManagement updateData(@RequestBody SolarManagement solar) {
        return service.updateData(solar);
    }

    // Delete Data
    @DeleteMapping("/delete/{id}")
    public String deleteData(@PathVariable String id) {
        return service.deleteData(id);
    }
}