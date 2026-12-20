package com.nihal.demo.todolist.dto;

import com.nihal.demo.todolist.model.Todo;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TodoRequest {
    
    @NotBlank
    private String title;
    private boolean completed;

    public Todo toTodo() {
        return Todo.builder()
            .title(title)
            .completed(completed)
            .build();
    }

}
