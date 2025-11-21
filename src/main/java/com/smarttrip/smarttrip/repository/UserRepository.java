package com.smarttrip.smarttrip.repository;

//public class UserRepository {
//
//}

import org.springframework.data.jpa.repository.JpaRepository;
import com.smarttrip.smarttrip.entity.User;

public interface UserRepository extends JpaRepository<User, Long> { }