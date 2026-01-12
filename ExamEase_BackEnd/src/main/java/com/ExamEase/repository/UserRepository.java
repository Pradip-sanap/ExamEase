package com.ExamEase.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ExamEase.model.User;

public interface UserRepository extends JpaRepository<User, Integer>{

	boolean existsByEmail(String email);
	User findByEmail(String email);
	
	public User findUserByUserId(int uid);
	
	 User findByFullName(String fullName);

}
