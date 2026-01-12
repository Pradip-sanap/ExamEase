package com.ExamEase.DTO;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserDTO {
	private int userId;
	private String fullName;
	private String username;
	private String email;
	private String phone;
	private String password;
	
	@JsonIgnore
	private List<ExamToUserDTO> examUsers;

	@Override
	public String toString() {
		return "User [userId=" + userId + ", fullName=" + fullName + ", username=" + username + ", email=" + email
				+ ", phone=" + phone + ", password=" + password + "]";
	}
}
