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

import com.ExamEase.DTO.ExamToUserDTO;
import com.ExamEase.DTO.ResultDTO;
import com.ExamEase.DTO.UserDTO;
import com.ExamEase.DTO.UserDashboardDTO;
import com.ExamEase.service.ExamService;
import com.ExamEase.service.ResultService;
import com.ExamEase.service.UserService;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "http://localhost:4200")
public class RegisterController {
	@Autowired
	private UserService userService;
	
	@Autowired
	private ExamService examService;
	
	@Autowired
	private ResultService resultService;
	
	@PostMapping("/saveUser")
	public ResponseEntity<?> saveUser(@RequestBody UserDTO user){
		 if (userService.isEmailExists(user.getEmail())) {
		        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Email already exists");
		    }
		return new ResponseEntity<UserDTO>(userService.saveUser(user),HttpStatus.CREATED);
	}
	
	@PostMapping("/updateUser")
    public ResponseEntity<String> updateUserProfile(@RequestBody UserDTO userProfileDto) {
        try {
            userService.updateUserProfile(userProfileDto);
            return ResponseEntity.ok("Profile updated successfully");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error updating profile: " + e.getMessage());
        }
    }
	 @GetMapping("/userData/{userId}")
	 public ResponseEntity<?> getExamById(@PathVariable("userId") int userId) {
			UserDTO loggedInUser = userService.getUserById(userId);
			List<ExamToUserDTO> exams =  examService.getExamRelatedToStudent(userId);
			
			String fullName = loggedInUser.getFullName();
			
			List<ResultDTO> results = resultService.getUserResult(fullName);
			if(!results.isEmpty()) {
    			int totalMarks = 0, obtainedMarks = 0;
    			for (int i = 0; i < results.size(); i++) {
    				totalMarks += results.get(i).getTotalmarks();
    				obtainedMarks += results.get(i).getMarksobtained();

    			}
    			float percentage = (obtainedMarks*100)/totalMarks;
    			String performance  =  getPerformance(percentage);	

    			
    			UserDashboardDTO udo = new UserDashboardDTO();
    			udo.setExamsize(exams.size());
    			udo.setAppearedexam(results.size());
    			udo.setPerformance(performance);
    			

    			return new ResponseEntity<UserDashboardDTO>(udo,HttpStatus.OK);
    		}else {
    			UserDashboardDTO udo1 = new UserDashboardDTO();
    			udo1.setExamsize(exams.size());
    			udo1.setPerformance("No Performance");
    			return new ResponseEntity<UserDashboardDTO>(udo1,HttpStatus.OK);
    		}
		}
	 
	 @GetMapping("/userGraphData/{userId}")
	 public ResponseEntity<List<ResultDTO>> userGraphData(@PathVariable("userId") int userId) {
		 	UserDTO loggedInUser = userService.getUserById(userId);
		 	String fullName = loggedInUser.getFullName();
			List<ResultDTO> results = resultService.getUserResult(fullName);
			return new ResponseEntity<List<ResultDTO>>(results,HttpStatus.OK);
	 }
	 

	 public String getPerformance(float Percentage) {
			if (Percentage >= 90) {
				return "Excellent";
			} else if (Percentage >= 80 ) {
				return "Very Good";
			} else if (Percentage >= 70 ) {
				return "Good";
			} else if (Percentage >= 60  ) {
				return "Average";
			} else if (Percentage >= 50  ) {
				return "Below Average";
			} else if (Percentage >= 35 ) {
				return "Need improvement";
			} else {
				return "Failing";
			}
		}
}
