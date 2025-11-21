//package com.smarttrip.smarttrip.controller;
//
//public class UserController {
//
//}

package com.smarttrip.smarttrip.controller;

import org.springframework.web.bind.annotation.*;
import com.smarttrip.smarttrip.entity.User;
import com.smarttrip.smarttrip.repository.UserRepository;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173") // For React or Postman access
public class UserController {
    private final UserRepository repo;

    public UserController(UserRepository repo) {
        this.repo = repo;
    }

    // ✅ Create a new user
    @PostMapping
    public User createUser(@RequestBody User user) {
        return repo.save(user);
    }

    // ✅ Get all users
    @GetMapping
    public List<User> getAllUsers() {
        return repo.findAll();
    }

    // ✅ Get a user by ID
    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id) {
        return repo.findById(id).orElseThrow();
    }
    
    @GetMapping("/count")
    public long getUserCount() {
        return repo.count();
    }

}
