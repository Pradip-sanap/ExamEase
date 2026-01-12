package com.ExamEase.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ExamEase.DTO.ExamDTO;
import com.ExamEase.DTO.QuestionDTO;
import com.ExamEase.DTO.ResultDTO;
import com.ExamEase.DTO.UserDTO;
import com.ExamEase.model.Exam;
import com.ExamEase.model.Result;
import com.ExamEase.model.User;
import com.ExamEase.service.ExamService;
import com.ExamEase.service.QuestionService;
import com.ExamEase.service.ResultService;
import com.ExamEase.service.UserService;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@RestController
@RequestMapping("/result")
@CrossOrigin(origins = "http://localhost:4200")
public class ResultController {

	@Autowired
	private ResultService resultService;

	@Autowired
	private UserService userService;

	@Autowired
	private ExamService examService;

	@Autowired
	private JavaMailSender mailSender;

	@GetMapping(path = "getAllResult")
	public ResponseEntity<List<ResultDTO>> getAllResult() {
		return new ResponseEntity<List<ResultDTO>>(resultService.getAllResult(), HttpStatus.OK);
	}
	
	@GetMapping(path = "getAllResultByExamId/{examid}")
	public ResponseEntity<List<ResultDTO>> getAllResultByExamId(@PathVariable("examid") int examid) {
		return new ResponseEntity<List<ResultDTO>>(resultService.getAllResultByExamId(examid), HttpStatus.OK);
	}

	@PostMapping("submitExam")
	public ResponseEntity<String> submitExam(@RequestBody ResultDTO resultDTO) {
		try {
			// Extract information from the ResultDTO
			int obtainedScore = resultDTO.getMarksobtained();
			int totalMarks = resultDTO.getTotalmarks();
			String examName = resultDTO.getExamname();
			String userName = resultDTO.getStudentname();

			// Retrieve user and exam details
			UserDTO user = userService.getUserByName(userName);
			ExamDTO exam = examService.findExamByExamname(examName);

			// Check if user and exam exist
			if (user == null || exam == null) {
				return new ResponseEntity<>("User or exam not found", HttpStatus.NOT_FOUND);
			}

			// Calculate percentage, grade, remarks, and status
			float percentage = (obtainedScore * 100.0f) / totalMarks;
			String grade = calculateGrade(percentage);
			String remarks = calculateRemarks(percentage);
			String status = calculateStatus(percentage);

			// Create Result object
			Result result = new Result();
			result.setStudentname(user.getFullName());
			result.setExamname(exam.getExamname());
			result.setMarksobtained(obtainedScore);
			result.setTotalmarks(totalMarks);
			result.setPercentage(percentage);
			result.setGrade(grade);
			result.setRemarks(remarks);
			result.setStatus(status);

			int examId = exam.getExamid();
			int userId = user.getUserId();

			// Save result
			resultService.saveResult(result);
			String userEmail = user.getEmail();
			sendEmail(userEmail, result);
			// Remove entry from examToUser table if necessary
			examService.removeExamAfterSubmit(examId, userId);

			return new ResponseEntity<>("Result submitted successfully", HttpStatus.OK);
		} catch (Exception e) {
			// Log the exception for debugging
			e.printStackTrace();
			return new ResponseEntity<>("Error submitting result", HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	// Helper methods to calculate grade, remarks, and status
	private String calculateGrade(float percentage) {
		if (percentage >= 90) {
			return "A+";
		} else if (percentage >= 80) {
			return "A";
		} else if (percentage >= 70) {
			return "B+";
		} else if (percentage >= 60) {
			return "B";
		} else if (percentage >= 50) {
			return "C+";
		} else if (percentage >= 35) {
			return "C";
		} else {
			return "F";
		}
	}

	private String calculateRemarks(float percentage) {
		if (percentage >= 90) {
			return "Excellent";
		} else if (percentage >= 80) {
			return "Very Good";
		} else if (percentage >= 70) {
			return "Good";
		} else if (percentage >= 60) {
			return "Average";
		} else if (percentage >= 50) {
			return "Below Average";
		} else if (percentage >= 35) {
			return "Need improvement";
		} else {
			return "Failing";
		}

	}

	private String calculateStatus(float percentage) {
		if (percentage >= 50) {
			return "Pass";
		} else {
			return "Fail";
		}
	}

	private void sendEmail(String userEmail, Result result) {
		MimeMessage message = mailSender.createMimeMessage();
		MimeMessageHelper helper = new MimeMessageHelper(message);
		try {
			helper.setFrom("cybtraining@evolvingsols.com");
			helper.setTo(userEmail);
			helper.setSubject("Result of: " + result.getExamname());

			String htmlContent = "<html><body style=\"font-family: Helvetica, Arial, sans-serif; min-width: 1000px; overflow: auto; line-height: 2\">"
					+ "<div style=\"margin: 50px auto; width: 80%; padding: 20px 0; background-color: #f8f9fa; border-radius: 10px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)\">"
					+ "<div style=\"text-align: center;\">"
					+ "<div style=\"font-size: 33px; color: #2a3753; font-weight: bold; margin-bottom: 20px;\">ExamEase</div>"
					+ "<p style=\"font-size: 16px;\">Hello,</p>"
					+ "<p>Welcome to ExamEase! We are excited to have you on board.</p>"
					+ "<p>You have received your exam result for <strong>" + result.getExamname() + "</strong>.</p>"
					+ "<table style=\"width: 100%; margin-top: 20px; border-collapse: collapse;\">" + "<tr>"
					+ "<th style=\"text-align: left; padding: 8px; background-color: #2a3753; color: #fff;\">Grade</th>"
					+ "<th style=\"text-align: left; padding: 8px; background-color: #2a3753; color: #fff;\">Marks Obtained</th>"
					+ "<th style=\"text-align: left; padding: 8px; background-color: #2a3753; color: #fff;\">Total Marks</th>"
					+ "<th style=\"text-align: left; padding: 8px; background-color: #2a3753; color: #fff;\">Percentage</th>"
					+ "<th style=\"text-align: left; padding: 8px; background-color: #2a3753; color: #fff;\">Remarks</th>"
					+ "</tr>" + "<tr>" + "<td style=\"text-align: left; padding: 8px; border-bottom: 1px solid #ddd;\">"
					+ result.getGrade() + "</td>"
					+ "<td style=\"text-align: left; padding: 8px; border-bottom: 1px solid #ddd;\">"
					+ result.getMarksobtained() + "</td>"
					+ "<td style=\"text-align: left; padding: 8px; border-bottom: 1px solid #ddd;\">"
					+ result.getTotalmarks() + "</td>"
					+ "<td style=\"text-align: left; padding: 8px; border-bottom: 1px solid #ddd;\">"
					+ result.getPercentage() + "%</td>"
					+ "<td style=\"text-align: left; padding: 8px; border-bottom: 1px solid #ddd;\">"
					+ result.getRemarks() + "</td>" + "</tr>" + "</table>"
					+ "<p style=\"font-size: 16px; margin-top: 20px;\">We hope you find this result satisfactory. If you have any questions or concerns, feel free to reach out to us.</p>"
					+ "<p style=\"font-size: 15px; margin-top: 20px;\">Regards,<br />Team ExamEase</p>" + "</div>"
					+ "<hr style=\"border: none; border-top: 2px solid #ddd;\">"
					+ "<div style=\"text-align: right; padding: 8px 0; color: #aaa; font-size: 0.8em;\">"
					+ "<p>ExamEase</p>" + "<p>Cybage Software, Pune</p>" + "</div>" + "</div>" + "</body></html>";

			helper.setText(htmlContent, true); // true indicates HTML content
			mailSender.send(message);
		} catch (MessagingException e) {
			e.printStackTrace();
			// Handle exception or log error message
		}
	}

}
