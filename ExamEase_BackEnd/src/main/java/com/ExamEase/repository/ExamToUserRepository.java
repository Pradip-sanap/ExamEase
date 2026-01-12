package com.ExamEase.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.ExamEase.model.ExamToUser;

public interface ExamToUserRepository  extends JpaRepository<ExamToUser, Long>{
	
	// Custom method to get ExamToUser objects corresponding to a given examid
    @Query("SELECT etu FROM ExamToUser etu WHERE etu.exam.examid = :examid")
    List<ExamToUser> findByExamId(@Param("examid") int examid);
    
    @Query("SELECT etu FROM ExamToUser etu WHERE etu.user.id = :userid")
    List<ExamToUser> findByUserId(@Param("userid") int userid);

    @Query("SELECT u FROM ExamToUser u WHERE u.user.userId = :userId")
    List<ExamToUser> getExamRelatedToStudent(int userId);

	

}
