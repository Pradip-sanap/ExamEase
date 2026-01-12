package com.ExamEase.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ExamEase.DTO.CourseDTO;
import com.ExamEase.DTO.ExamDTO;
import com.ExamEase.DTO.ExamToUserDTO;
import com.ExamEase.model.Course;
import com.ExamEase.model.Exam;
import com.ExamEase.model.ExamToUser;
import com.ExamEase.model.User;
import com.ExamEase.repository.CourseRepository;
import com.ExamEase.repository.ExamRepository;
import com.ExamEase.repository.ExamToUserRepository;
import com.ExamEase.repository.UserRepository;

import jakarta.transaction.Transactional;

@Service
public class ExamServiceImpl implements ExamService {
	@Autowired
	private ExamRepository examRepository;

	@Autowired
	private CourseRepository courseRepository;
	
	@Autowired
	private ExamToUserRepository examToUserRepository;
	
	@Autowired
	private UserRepository userRepository;
	
	

	@Autowired
	private ModelMapper modelMapper;

	@Override
	public List<ExamDTO> getAllExams() {

		List<Exam> exams = examRepository.findAll();
		return exams.stream().map(exam -> modelMapper.map(exam, ExamDTO.class)).collect(Collectors.toList());

	}
	@Override
    public List<ExamToUser> findByUserId(int studid) {
        return examToUserRepository.findByUserId(studid);
    }

	@Override
	public ExamDTO addExamDetails(ExamDTO examDTO, int courseId) {

		Course course = courseRepository.findCourseByCourseid(courseId);

		Exam exam = modelMapper.map(examDTO, Exam.class);
		exam.setCourse(course);
		exam = examRepository.save(exam);

		return modelMapper.map(exam, ExamDTO.class);
	}

	@Override
	public boolean deleteExamById(int examid) {
		
		if (examRepository.findById(examid) != null) {
			examRepository.delete(examid);
			return true;
		}
		return false;
	}

	public boolean updateExam(ExamDTO examDTO, int examId) {  
		Exam existingExam = examRepository.findExamByExamid(examId);
		if(existingExam == null) {
			return false;
		}
		
		//updating fields of exisiting Exam entity.
		existingExam.setExamname(examDTO.getExamname());
		existingExam.setExamduration(examDTO.getExamduration());
		existingExam.setExamtime(examDTO.getExamtime()); 
		
		//save the Updated exam
		existingExam = examRepository.save(existingExam);
		  
		return true;
	}

	@Override
	public ExamDTO getExamById(int eid) {
		Exam exam = examRepository.findExamByExamid(eid);
		
		return modelMapper.map(exam, ExamDTO.class);
	}
	
	public List<ExamDTO> findExamsByCourseId(int courseId) {
		List<Exam> exams = examRepository.findExamByCourse_Courseid(courseId);
		return exams.stream().map(exam -> modelMapper.map(exam, ExamDTO.class)).collect(Collectors.toList());
		 
    }

	@Override
	public ExamToUserDTO saveStudentToExam(ExamToUserDTO examToUserDTO) {
		ExamToUser obj = modelMapper.map(examToUserDTO, ExamToUser.class);
		obj = examToUserRepository.save(obj);
		return modelMapper.map(obj, ExamToUserDTO.class);
	}

	@Override
	public List<ExamToUserDTO> getAssignStudents(int examid) {
		List<ExamToUser> allstudents = examToUserRepository.findByExamId(examid);
		
		return allstudents.stream().map(obj -> modelMapper.map(obj, ExamToUserDTO.class)).collect(Collectors.toList());
	}
	
	@Override
	public List<ExamToUserDTO> getAllAssignStudents() {
		List<ExamToUser> allstudents = examToUserRepository.findAll();
		
		return allstudents.stream().map(obj -> modelMapper.map(obj, ExamToUserDTO.class)).collect(Collectors.toList());
	}
	
	@Override
	public List<ExamToUserDTO> getExamRelatedToStudent(int userId) {
		List<ExamToUser> exams = examToUserRepository.getExamRelatedToStudent(userId);
		return exams.stream().map(obj -> modelMapper.map(obj, ExamToUserDTO.class)).collect(Collectors.toList());
		
	}
	
	@Override
	public ExamDTO findExamByExamname(String examName) {
	    Exam exam = examRepository.findExamByExamname(examName);
	    return exam != null ? modelMapper.map(exam, ExamDTO.class) : null;
	}
	 @Override
	 @Transactional
	    public void removeExamAfterSubmit(int examId, int userId) {
	        try {
	            examRepository.removeExamAfterSubmit(examId, userId);
	        } catch (Exception e) {
	            // Handle exception
	        }
	    }

}
