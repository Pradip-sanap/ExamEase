package com.ExamEase.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ExamEase.model.CodingMock;
import com.ExamEase.repository.CodingMockRepository;


@Service
public class CodingMockService {
	
    @Autowired
    private CodingMockRepository codingMockRepository;

    public List<CodingMock> getAllCodingMocks() {
        return codingMockRepository.findAll();
    }

}
