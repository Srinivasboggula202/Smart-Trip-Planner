package com.smarttrip.smarttrip.controller;

//public class TripController {
//
//}

//package com.smarttrip.controller;

import org.springframework.web.bind.annotation.*;
import com.smarttrip.smarttrip.entity.Trip;
import com.smarttrip.smarttrip.service.TripService;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/users/{userId}/trips")
@CrossOrigin(origins = "http://localhost:5173") // React port
public class TripController {
    private final TripService service;

    public TripController(TripService service) {
        this.service = service;
    }

    @PostMapping
    public Trip createTrip(@PathVariable Long userId, @RequestBody Trip trip) {
        return service.createTrip(userId, trip);
    }

    @GetMapping
    public List<Trip> getTrips(@PathVariable Long userId) {
        return service.getTripsByUser(userId);
    }
    
    @GetMapping("/summary")
    public Map<String, Object> getTripSummary() {
        List<Trip> trips = service.getAllTrips();
        double avgBudget = trips.stream()
                .mapToDouble(Trip::getBudget)
                .average()
                .orElse(0.0);
        long totalTrips = trips.size();

        // find top destination (most common)
        Map<String, Long> destinationCount = trips.stream()
                .collect(Collectors.groupingBy(Trip::getDestination, Collectors.counting()));

        String topDestination = destinationCount.entrySet().stream()
                .max(Map.Entry.comparingByValue())
                .map(Map.Entry::getKey)
                .orElse("N/A");

        Map<String, Object> summary = new HashMap<>();
        summary.put("totalTrips", totalTrips);
        summary.put("avgBudget", avgBudget);
        summary.put("topDestination", topDestination);

        return summary;
    }

}
