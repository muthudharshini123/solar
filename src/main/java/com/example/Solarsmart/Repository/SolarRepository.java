package com.example.Solarsmart.Repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.example.Solarsmart.Model.SolarManagement;

@Repository
public interface SolarRepository extends MongoRepository<SolarManagement, String> {

    List<SolarManagement> findByEmail(String email);

}