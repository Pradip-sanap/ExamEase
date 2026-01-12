package com.ExamEase.repository;
import com.ExamEase.model.Learn;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface LearnRepository extends JpaRepository<Learn, Integer> {	
	@Query("SELECT l FROM Learn l WHERE lower(l.instructor) LIKE lower(concat('%', ?1, '%')) " +
	           "OR lower(l.name) LIKE lower(concat('%', ?1, '%')) " +
	           "OR lower(l.topic) LIKE lower(concat('%', ?1, '%'))")
	    List<Learn> findByInstructorOrNameOrTopicContainingIgnoreCase(String searchQuery);
	
	List<Learn> findByTopic(String topic);
}