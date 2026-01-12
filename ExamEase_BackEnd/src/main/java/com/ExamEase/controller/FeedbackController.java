package com.ExamEase.controller;


import com.ExamEase.DTO.FeedbackDTO;
import com.ExamEase.service.FeedbackService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "http://localhost:4200")
public class FeedbackController {
	@Autowired
    private FeedbackService feedbackService;

    @PostMapping("/addFeedback")
    public ResponseEntity<FeedbackDTO> addFeedback(@RequestBody FeedbackDTO feedbackDTO) {
        FeedbackDTO savedFeedback = feedbackService.saveFeedback(feedbackDTO);
        return new ResponseEntity<FeedbackDTO>(savedFeedback, HttpStatus.CREATED);
    }
}
