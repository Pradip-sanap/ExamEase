package com.ExamEase.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.ExamEase.model.Exam;
import com.ExamEase.model.ExamToUser;
import com.ExamEase.model.User;
import com.ExamEase.repository.ExamRepository;
import com.ExamEase.service.ExamService;



import jakarta.servlet.http.HttpSession;


@RestController
@RequestMapping("/exams")
@CrossOrigin(origins = "http://localhost:4200")


public class ExamsController {
	@Autowired
    private HttpSession httpSession;

    @Autowired
    private ExamService examService;

    @Autowired
    private ExamRepository examRepository;

    @GetMapping("/getExamRelatedToUser")
    public String getExamsPage(Model model) {
        User loggedInUser = (User) httpSession.getAttribute("loggedInUser");
        if (loggedInUser != null) {
            int userid = loggedInUser.getUserId();

            List<ExamToUser> examToUsers = examService.findByUserId(userid);


            List<Exam> allExams = new ArrayList<>();

            for (ExamToUser examToUser : examToUsers) {
                Exam exam = examToUser.getExam();
                allExams.add(exam);
            }

            
            model.addAttribute("allExams", allExams);
            model.addAttribute("userid", userid);

            return "ExamsPage";
        }
        return "redirect:/SignIn";
    }
	    @GetMapping("/startTest")
	    public String startTest(Model model, @RequestParam int examid, @RequestParam int userid) {
	        model.addAttribute("examid", examid);
	        model.addAttribute("userid", userid);

	        Exam exam = examRepository.findById(examid).orElse(null);
	        if (exam != null) {
	            model.addAttribute("examName", exam.getExamname());
	            model.addAttribute("examDuration", exam.getExamduration());
	        }

	        return "Test";
	    }
	
}
