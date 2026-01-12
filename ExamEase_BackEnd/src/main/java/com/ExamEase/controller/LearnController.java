package com.ExamEase.controller;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ExamEase.DTO.LearnDTO;
import com.ExamEase.service.LearnService;

@RestController
@RequestMapping("/learn")
@CrossOrigin(origins = "http://localhost:4200")
public class LearnController {
	@Autowired
    private LearnService learnService;

	 @PostMapping("/addCourse")
	    public ResponseEntity<LearnDTO> addCourse(@RequestBody LearnDTO courseDTO) {
	        LearnDTO addedCourse = learnService.addCourse(courseDTO);
	        return new ResponseEntity<>(addedCourse, HttpStatus.CREATED);
	    }
	 
    @GetMapping("/pythonCourses")
    public ResponseEntity<List<LearnDTO>> getPythonCourses() {
    	return new ResponseEntity<List<LearnDTO>>(learnService.showPythonCourse(),HttpStatus.OK);
    }
    
    @GetMapping("/javaCourses")
    public ResponseEntity<List<LearnDTO>> getJavaCourses() {
    	return new ResponseEntity<List<LearnDTO>>(learnService.showJavaCourses(),HttpStatus.OK);
    }
    
    @GetMapping("/dotnetCourses")
    public ResponseEntity<List<LearnDTO>> getDotNetCourses() {
    	return new ResponseEntity<List<LearnDTO>>(learnService.showDotNetCourses(),HttpStatus.OK);
    }
    
    @GetMapping("/search/{query}")
    public ResponseEntity<List<LearnDTO>> searchCourses(@PathVariable String query) {
    	return new ResponseEntity<List<LearnDTO>>(learnService.searchCourses(query),HttpStatus.OK);
    }
}
