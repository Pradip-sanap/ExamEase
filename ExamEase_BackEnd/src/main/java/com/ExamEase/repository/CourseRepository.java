package com.ExamEase.repository;
 

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.ExamEase.DTO.CourseDTO;
import com.ExamEase.model.Course;
import com.ExamEase.model.Question; 

@Repository
public interface CourseRepository extends JpaRepository<Course, Integer> {
 
	
	
	public Course findCourseByCourseid(int courseid);
	
	@Query("SELECT c FROM Course c ORDER BY c.courseid")
	List<Course> getAllCoursesUsingLimit(@Param("start") int start, @Param("end") int end);

	
	

}
