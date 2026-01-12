package com.ExamEase.controller;

import java.util.HashMap;
import java.util.Map;
import java.util.Random;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;


import com.ExamEase.DTO.UserDTO;
import com.ExamEase.service.UserService;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "http://localhost:4200")
public class LoginController {
	@Autowired
	private UserService userService;
	
	@Autowired
    private BCryptPasswordEncoder passwordEncoder;
	
	 @Autowired
	 private JavaMailSender mailSender;
	 
	 private static final int OTP_LENGTH = 6;
	 private Map<String, String> otpMap = new HashMap<>();
	
	@PostMapping("/loggedin")
    public ResponseEntity<?> signIn(@RequestBody UserDTO userDTO) {
        try {
            // Check if email exists
            if (!userService.isEmailExists(userDTO.getEmail())) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid email or password");
            }

            // Retrieve user by email
            UserDTO user = userService.getUserByEmail(userDTO.getEmail());

            // Compare passwords
            if (!passwordEncoder.matches(userDTO.getPassword(), user.getPassword())) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid email or password");
            }

            // Authentication successful
            return new ResponseEntity<UserDTO>(user,HttpStatus.OK);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("An error occurred during authentication");
        }
    }
	
	@PostMapping("/forgotPassword")
    public ResponseEntity<String> processForgotPassword(@RequestParam("email") String email) {
        if (userService.isEmailExists(email)) {
            String otp = generateOTP();
            sendOTPEmail(email, otp);
            otpMap.put(email, otp);
        	
        	return new ResponseEntity<String>("Email Found",HttpStatus.OK);
        } else {
        	return new ResponseEntity<String>("Email not Found",HttpStatus.BAD_REQUEST);
        }
    }
	
	 @PostMapping("/resetPassword")
	    public ResponseEntity<?> resetPassword(@RequestParam("email") String email,
	                                           @RequestParam("token") String token,
	                                           @RequestParam("newPassword") String newPassword) {
	        if (verifyOTP(email, token)) {
	            userService.resetPassword(email, newPassword);
	            otpMap.remove(email);
	            return ResponseEntity.ok().build();
	        } else {
	            return ResponseEntity.badRequest().body("Invalid OTP. Please enter a valid OTP.");
	        }
	    }
	
	 private String generateOTP() {
	        Random random = new Random();
	        StringBuilder otp = new StringBuilder();
	        for (int i = 0; i < OTP_LENGTH; i++) {
	            otp.append(random.nextInt(10));
	        }
	        return otp.toString();
	    }
	 
	 
	 private void sendOTPEmail(String email, String otp) {
	        MimeMessage message = mailSender.createMimeMessage();
	        MimeMessageHelper helper = new MimeMessageHelper(message);
	        try {
	        	helper.setFrom("cybtraining@evolvingsols.com");
	            helper.setTo(email);
	            helper.setSubject("Password Reset OTP");

	            String htmlContent = "<html><body>"
	            	    + "<div style=\"font-family: Helvetica,Arial,sans-serif;min-width:1000px;overflow:auto;line-height:2\">"
	            	    + "<div style=\"margin:50px auto;width:80%;padding:20px 0\">"
	            	    + "<div style=\"border-bottom:5px solid #eee\">\r\n"
	            	    + "  <div style=\"font-size:30px;color: #f7c800;text-decoration:none;font-weight:600\">ExamEase</div>"
	            	    + "</div>"
	            	    + "<p style=\"font-size:15px\">Hello,</p>\r\n"
	            	    + "<p>Thank you for choosing ExamEase. Use this OTP to complete password Reset and verify your account on ExamEase.</p>"
	            	    + "<p>Remember, Never share this OTP with anyone.</p>"
	            	    + "<h2 style=\"background: #00466a;margin: 0 auto;width: max-content;padding: 0 10px;color: #fff;border-radius: 4px;\">"
	            	    + otp
	            	    + "</h2>\r\n"
	            	    + "<p style=\"font-size:15px;\">Regards,<br />Team ExamEase</p>"
	            	    + "<hr style=\"border:none;border-top:5px solid #eee\" />"
	            	    + "<div style=\"float:right;padding:8px 0;color:#aaa;font-size:0.8em;line-height:1;font-weight:300\">"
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
	 
	 private boolean verifyOTP(String email, String enteredOTP) {
	        String storedOTP = otpMap.get(email);
	        
	        return storedOTP != null && storedOTP.equals(enteredOTP);
	    }
	 


}
