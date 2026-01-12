package com.ExamEase.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ExamEase.model.Feedback;

public interface FeedbackRepository extends JpaRepository<Feedback, Integer> {

}
