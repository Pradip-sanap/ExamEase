package com.ExamEase.controller;


import java.util.List;



import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;

import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

import org.springframework.web.bind.annotation.RestController;

import com.ExamEase.DTO.CourseDTO;
import com.ExamEase.DTO.QuestionDTO;
import com.ExamEase.service.CourseService; 

@RestController
@RequestMapping("/course")
@CrossOrigin(origins = "http://localhost:4200")
public class CourseController {
	
	@Autowired
	private CourseService courseService; 

	@GetMapping(path = "getAllCourses")
	public ResponseEntity<List<CourseDTO>> getAllCourse( ) {  
		return new ResponseEntity<List<CourseDTO>>(courseService.getAllCourses(), HttpStatus.OK);
	} 
	
	@GetMapping(path = "getAllCoursesUsingLimit/{start}/{end}")
	public ResponseEntity<List<CourseDTO>> getAllQuestionsUsingLimit(@PathVariable("start") int start, @PathVariable("end") int end){
		return new ResponseEntity<List<CourseDTO>>(courseService.getAllCoursesUsingLimit(start, end), HttpStatus.OK);
	}
	
	@PostMapping(path = "addCourse")
    public ResponseEntity<CourseDTO> addEmployeeDetails(@RequestBody CourseDTO courseDTO) {  
        return new ResponseEntity<CourseDTO>(courseService.addCourseDetails(courseDTO), HttpStatus.CREATED);
    } 
	
	@GetMapping(path = "getCourseById/{cid}")
	public ResponseEntity<CourseDTO> getCourseById(@PathVariable("cid") int courseId ) {  
		return new ResponseEntity<CourseDTO>(courseService.getCourseById(courseId), HttpStatus.OK);
	}
	
	@DeleteMapping(path = "deleteCourseById/{cid}")
	public ResponseEntity<String> deleteCourseById(@PathVariable("cid") int courseId ) {  
		String mesg = "";
		if(courseService.deleteCourseById(courseId)) {
			mesg = "Successfully deleted.";
		}else {
			mesg = "Delete Unsuccessful.";
		}
		return new ResponseEntity<String>(mesg, HttpStatus.OK);
	}
	
	@PutMapping(path = "updateCourse/{cid}")
	public ResponseEntity<String> updateCourseById(@RequestBody CourseDTO courseDTO, @PathVariable("cid") int courseId ) {  
		String mesg = "";
		if(courseService.updateCourse(courseDTO,courseId)) {
			mesg = "Successfully Updated.";
		}else {
			mesg = "Update Unsuccessful.";
		}
		return new ResponseEntity<String>(mesg, HttpStatus.OK);
	}


	
}
