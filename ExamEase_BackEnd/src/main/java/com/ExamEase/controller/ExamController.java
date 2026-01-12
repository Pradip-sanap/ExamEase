package com.ExamEase.controller;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ExamEase.DTO.ExamDTO;
import com.ExamEase.DTO.ExamToUserDTO;
import com.ExamEase.DTO.UserDTO;
import com.ExamEase.model.ExamToUser;
import com.ExamEase.model.User;
import com.ExamEase.service.ExamService;
import com.ExamEase.service.UserService;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@RestController
@RequestMapping("/exam")
@CrossOrigin(origins = "http://localhost:4200")
public class ExamController {

	@Autowired
	private ExamService examService;
	
	@Autowired
	private ModelMapper modelMapper;
	
	@Autowired
	 private JavaMailSender mailSender;

//	@Autowired
//	private CourseService courseService;
//	
//	@Autowired 
//	private QuestionService questionService;

	@Autowired
	private UserService userService;

	@GetMapping(path = "getAllExams")
	public ResponseEntity<List<ExamDTO>> getAllExams() {
		return new ResponseEntity<List<ExamDTO>>(examService.getAllExams(), HttpStatus.OK);
	}

	@PostMapping(path = "addExam/{cid}")
	public ResponseEntity<ExamDTO> addEmployeeDetails(@RequestBody ExamDTO examDTO, @PathVariable("cid") int cid) {
		return new ResponseEntity<ExamDTO>(examService.addExamDetails(examDTO, cid), HttpStatus.CREATED);
	}

	@DeleteMapping(path = "deleteExamById/{examId}")
	public ResponseEntity<String> deleteEmployeeById(@PathVariable("examId") int examId) {
		String mesg = "";
		if (examService.deleteExamById(examId)) {

			mesg = "Successfully Deleted";
		} else {
			mesg = "Delete Unsuccessful.";
		}
		return new ResponseEntity<String>(mesg, HttpStatus.OK);
	}

	@PutMapping(path = "updateExam/{examid}")
	public ResponseEntity<String> updateExamById(@RequestBody ExamDTO examDTO, @PathVariable("examid") int examid) {
		String mesg = "";
		if (examService.updateExam(examDTO, examid)) {
			mesg = "Successfully Updated.";
		} else {
			mesg = "Update Unsuccessful.";
		}
		return new ResponseEntity<String>(mesg, HttpStatus.OK);
	}

	@GetMapping(path = "getExamById/{examid}")
	public ResponseEntity<ExamDTO> getExamById(@PathVariable("examid") int examid) {
		return new ResponseEntity<ExamDTO>(examService.getExamById(examid), HttpStatus.OK);
	}
	 @GetMapping("/getExamsByUserId/{userId}")
	    public ResponseEntity<List<ExamDTO>> getExamsByUserId(@PathVariable("userId") int userId) {
	        List<ExamToUser> examsForUser = examService.findByUserId(userId);
	        List<ExamDTO> examDTOs = new ArrayList<>();
	        for (ExamToUser examToUser : examsForUser) {
	            
				ExamDTO examDTO = modelMapper.map(examToUser.getExam(), ExamDTO.class);
	            examDTOs.add(examDTO);
	        }
	        return ResponseEntity.ok(examDTOs);
	    }
//	@GetMapping(path = "getExamByUserId/{userid}")
//	public ResponseEntity<ExamToUserDTO> getExamByUserId(@PathVariable("userid") int userid) {
//		return new ResponseEntity<ExamToUserDTO>((ExamToUserDTO) examService.findByUserId(userid), HttpStatus.OK);
//	}
	

	@GetMapping("/getExamByCourseId/{courseid}")
	public ResponseEntity<List<ExamDTO>> getExamsByCourseId(@PathVariable("courseid") int courseId) {
		List<ExamDTO> exams = examService.findExamsByCourseId(courseId);
		return new ResponseEntity<>(exams, HttpStatus.OK);
	}

	@GetMapping(path = "/saveStudentToExam/{selectedIds}/{examId}")
	public ResponseEntity<String> saveStudentToExam(@PathVariable("selectedIds") String selectedIds, @PathVariable("examId") String eId) 
	{
		int examId = Integer.parseInt(eId);
		ExamDTO examDTO = examService.getExamById(examId);
		String[] strArray = selectedIds.split(",");

		for (int i = 0; i < strArray.length; i++) {
			int a = Integer.parseInt(strArray[i]);
			UserDTO user = userService.getUserById(a);
			
			if (user != null) {
				String userEmail = user.getEmail();
				 sendEmail(userEmail,examDTO);
				 ExamToUserDTO obj = new ExamToUserDTO();
				 obj.setExam(examDTO);
				 obj.setUser(user);
				 examService.saveStudentToExam(obj);
			}
		}

		String mesg = "Exam Are added to Students successfully.";

		return new ResponseEntity<>(mesg, HttpStatus.OK);

	}
	
	@GetMapping(path = "getAssignStudents/{examid}")
	public ResponseEntity<List<ExamToUserDTO>> getAssignStudents(@PathVariable("examid") int examid){
		return new ResponseEntity<List<ExamToUserDTO>>(examService.getAssignStudents(examid), HttpStatus.OK);
	}
	
	@GetMapping(path = "getAllAssignStudents")
	public ResponseEntity<List<ExamToUserDTO>> getAllAssignStudents( ){
		return new ResponseEntity<List<ExamToUserDTO>>(examService.getAllAssignStudents(), HttpStatus.OK);
	}
	
	@GetMapping(path = "getExamByExamName/{examName}")
	public ResponseEntity<ExamDTO> getExamByExamName(@PathVariable("examName") String examName) {
	    ExamDTO examDTO = examService.findExamByExamname(examName);
	    if (examDTO != null) {
	        return ResponseEntity.ok(examDTO);
	    } else {
	        return ResponseEntity.notFound().build();
	    }
	}

	
	private void sendEmail(String userEmail, ExamDTO examdto) {
		MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message);
        try {
        	helper.setFrom("cybtraining@evolvingsols.com");
        	 helper.setTo(userEmail);
        	 helper.setSubject("Assessment on: " + examdto.getExamname());

             String htmlContent = "<html><body>"
                     + "<div style=\"font-family: Helvetica, Arial, sans-serif; min-width: 1000px; overflow: auto; line-height: 2\">"
                     + "<div style=\"margin: 50px auto; width: 80%; padding: 20px 0\">"
                     + "<div style=\"border-bottom: 5px solid #eee\">\r\n"
                     + "  <div style=\"font-size: 33px; color: #2a3753; text-decoration: none; font-weight: bolder\">ExamEase</div>"
                     + "</div>"
                     + "<p style=\"font-size: 15px\">Hello,</p>\r\n"
                     + "<p>Welcome to ExamEase! We are excited to have you on board.</p>"
                     + "<p>You are invited to take part in the assessment <strong>" + examdto.getExamname() + "</strong>.</p>"
                     + "<p>The exam duration is: <strong>" + examdto.getExamduration() + " minutes</strong>.</p>"
                     + "<p>Here you can manage your exams, track your progress, and much more.</p>"
                     + "<p>Get started now and experience the power of ExamEase!</p>"
                     + "<p style=\"font-size: 15px;\">Regards,<br />Team ExamEase</p>"
                     + "<hr style=\"border: none; border-top: 5px solid #eee\" />"
                     + "<div style=\"float: right; padding: 8px 0; color: #aaa; font-size: 0.8em; line-height: 1; font-weight: 300\">"
                     + "  <p>ExamEase</p>\r\n"
                     + "  <p>Cybage Software, Pune</p>"
                     + " </div>"
                     + "</div>"
                     + "</div>"
                     + "</body></html>";

             helper.setText(htmlContent, true); // true indicates HTML content
             mailSender.send(message);
         } catch (MessagingException e) {
             e.printStackTrace();
             // Handle exception or log error message
         }
	}
}
