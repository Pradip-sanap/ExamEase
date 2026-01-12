package com.ExamEase.controller;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ExamEase.DTO.CompilerResponseDTO;
import com.ExamEase.DTO.MockDTO;
import com.ExamEase.model.CodingQuestion;
import com.ExamEase.service.CodingQuestionService;



@RestController
@RequestMapping("/coding")
@CrossOrigin(origins = "http://localhost:4200")
public class CompilerController {
    
    @Autowired
    private CodingQuestionService codingQuestionService;

    @PostMapping("/compileCode")
    public ResponseEntity<CompilerResponseDTO> compileCode(@RequestBody MockDTO codeRequest) {
    	CodingQuestion codingQuestion = codeRequest.getCodingQuestion();
        String code = codeRequest.getCode();
        String language = codeRequest.getLanguage();

        CompilerResponseDTO responseDTO = codingQuestionService.compileAndTestCode(code, language, codingQuestion);

        return new ResponseEntity<>(responseDTO, HttpStatus.OK);
    }
}