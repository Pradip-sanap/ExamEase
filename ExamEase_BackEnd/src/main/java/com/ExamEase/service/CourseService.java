package com.ExamEase.service;

 

import java.util.List;

import com.ExamEase.DTO.CourseDTO; 
 
public interface CourseService {
	
	
	
	public CourseDTO addCourseDetails(CourseDTO courseDTO) ;
	
	public List<CourseDTO> getAllCourses();

	public CourseDTO getCourseById(int courseId);
	
	public boolean deleteCourseById(int courseId);
	
	public boolean updateCourse(CourseDTO courseDTO,int courseId);
	

	public List<CourseDTO> getAllCoursesUsingLimit(int start,int end);
}
