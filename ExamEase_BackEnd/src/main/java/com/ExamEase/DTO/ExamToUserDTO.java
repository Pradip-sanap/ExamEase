package com.ExamEase.DTO;

 
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data 
@NoArgsConstructor
@AllArgsConstructor 
public class ExamToUserDTO { 
    private Long id;  
    private ExamDTO exam; 
    private UserDTO user;
}
