package com.example.Solarsmart.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.Solarsmart.Model.SolarManagement;
import com.example.Solarsmart.Repository.SolarRepository;

@Service
public class SolarService {

    @Autowired
    private SolarRepository repository;

    // Save
    public SolarManagement saveData(SolarManagement solar) {
        return repository.save(solar);
    }

    // Get All
    public List<SolarManagement> getAllData() {
        return repository.findAll();
    }
    public List<SolarManagement> getByEmail(String email) {
    	return repository.findByEmail(email);
    }

    // Get By Id
    public SolarManagement getById(String id) {
        return repository.findById(id).orElse(null);
    }

    // Update
    public SolarManagement updateData(SolarManagement solar) {
        return repository.save(solar);
    }

    // Delete
    public String deleteData(String id) {
        repository.deleteById(id);
        return "Deleted Successfully";
    }
}
