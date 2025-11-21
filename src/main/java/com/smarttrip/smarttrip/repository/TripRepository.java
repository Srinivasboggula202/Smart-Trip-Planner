package com.smarttrip.smarttrip.repository;

//public class TripRepository {
//
//}


import org.springframework.data.jpa.repository.JpaRepository;
import com.smarttrip.smarttrip.entity.Trip;
import java.util.List;

public interface TripRepository extends JpaRepository<Trip, Long> {
    List<Trip> findByUserId(Long userId);
}