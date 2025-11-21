package com.smarttrip.smarttrip.service;

//public class TripService {
//
//}


//package com.smarttrip.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.smarttrip.smarttrip.repository.TripRepository;
import com.smarttrip.smarttrip.repository.UserRepository;
import com.smarttrip.smarttrip.entity.Trip;
import com.smarttrip.smarttrip.entity.User;

import java.util.List;

@Service
public class TripService {
    private final TripRepository tripRepo;
    private final UserRepository userRepo;

    public TripService(TripRepository tripRepo, UserRepository userRepo) {
        this.tripRepo = tripRepo;
        this.userRepo = userRepo;
    }

    @Transactional
    public Trip createTrip(Long userId, Trip trip) {
        User user = userRepo.findById(userId).orElseThrow();
        trip.setUser(user);
        return tripRepo.save(trip);
    }

    public List<Trip> getTripsByUser(Long userId) {
        return tripRepo.findByUserId(userId);
    }
    
    public List<Trip> getAllTrips() {
        return tripRepo.findAll();
    }

}
