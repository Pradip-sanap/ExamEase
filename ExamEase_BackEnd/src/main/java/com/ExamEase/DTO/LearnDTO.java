package com.ExamEase.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LearnDTO {
	private int courseId;
	private String name;
    private String instructor;
    private String imageUrl;
    private int rating;
    private String url;
    private String topic;
    
    @Override
    public String toString() {
        return "LearnDTO{" +
                "courseId=" + courseId +
                ", name='" + name + '\'' +
                ", instructor='" + instructor + '\'' +
                ", rating=" + rating +
                ", url='" + url + '\'' +
                ", imageUrl='" + imageUrl + '\'' +
                ", topic='" + topic + '\'' +
                '}';
    }
}
