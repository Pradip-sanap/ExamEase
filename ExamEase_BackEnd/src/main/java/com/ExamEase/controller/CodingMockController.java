package com.ExamEase.controller;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ExamEase.model.CodingMock;
import com.ExamEase.model.CodingQuestion;
import com.ExamEase.model.CodingTestCases;
import com.ExamEase.service.CodingMockService;
import com.ExamEase.service.CodingQuestionService;



@RestController
@RequestMapping("/coding")
@CrossOrigin(origins = "http://localhost:4200")
public class CodingMockController {
    @Autowired
    private CodingMockService codingMockService;
    
    @Autowired
    private CodingQuestionService codingQuestionService;


    @GetMapping("/mock")
    public ResponseEntity<List<CodingMock>> getAllCodingMocks() {
        List<CodingMock> codingMocks = codingMockService.getAllCodingMocks();
        return new ResponseEntity<>(codingMocks, HttpStatus.OK);
    }

    @GetMapping("/question/{examId}")
    public ResponseEntity<CodingQuestion> getCodingQuestionsByExamId(@PathVariable int examId) {
        CodingQuestion codingQuestions = codingQuestionService.getCodingQuestionsByExamId(examId);
        return new ResponseEntity<>(codingQuestions, HttpStatus.OK);
    }
    
    @GetMapping("/testCases/{questionId}")
    public ResponseEntity<List<CodingTestCases>> getTestCasesForQuestion(@PathVariable int questionId) {
        List<CodingTestCases> testCases = codingQuestionService.getTestCasesForQuestion(questionId);
        return new ResponseEntity<>(testCases, HttpStatus.OK);
    }
}
