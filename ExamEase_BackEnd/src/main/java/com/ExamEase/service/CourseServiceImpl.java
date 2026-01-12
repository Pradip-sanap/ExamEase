package com.ExamEase.service;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ExamEase.DTO.CourseDTO;
import com.ExamEase.DTO.QuestionDTO;
import com.ExamEase.model.Course;
import com.ExamEase.repository.CourseRepository;

@Service
public class CourseServiceImpl implements CourseService {

	@Autowired
	private CourseRepository courseRepository;

	@Autowired
	private ModelMapper modelMapper;

	public List<CourseDTO> getAllCourses() {
		List<Course> course = courseRepository.findAll();
		return course.stream().map(employee -> modelMapper.map(employee, CourseDTO.class)).collect(Collectors.toList());
	}
	
	@Override
	public List<CourseDTO> getAllCoursesUsingLimit(int start, int end) {
		List<Course> questions = courseRepository.getAllCoursesUsingLimit(start, end);
		return questions.stream().map(employee -> modelMapper.map(employee, CourseDTO.class)).collect(Collectors.toList());
 
	}

	public CourseDTO addCourseDetails(CourseDTO courseDTO) {
		Course course = modelMapper.map(courseDTO, Course.class);
		course = courseRepository.save(course);
		return modelMapper.map(course, CourseDTO.class);
	}

	public CourseDTO getCourseById(int courseId) { 
		Course course = (Course) courseRepository.findCourseByCourseid(courseId);
		return modelMapper.map(course, CourseDTO.class);
	}

	public boolean deleteCourseById(int courseId) { 
		 courseRepository.deleteById(courseId);
		 Course course = courseRepository.findCourseByCourseid(courseId);
		 if(course == null) {
			 return true;
		 }
		return false;
	}
	
	public boolean updateCourse(CourseDTO courseDTO,int courseId) { 
		
		Course existingCourse = courseRepository.findCourseByCourseid(courseId);
		if (existingCourse == null) { 
            return false;  
        }

        // Update the fields of the existing Course entity with the data from the updatedCourseDTO
        existingCourse.setCoursename(courseDTO.getCoursename());
        existingCourse.setCoursedescription(courseDTO.getCoursedescription()); 

        // Save the updated Course entity back to the database
        existingCourse = courseRepository.save(existingCourse);

        // Map the updated Course entity back to a CourseDTO
//        modelMapper.map(existingCourse, CourseDTO.class);
		
		
		return true;
	}

}
