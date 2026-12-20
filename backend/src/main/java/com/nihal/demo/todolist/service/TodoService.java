package com.nihal.demo.todolist.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import com.nihal.demo.todolist.model.Todo;
import com.nihal.demo.todolist.repository.TodoRepository;
import com.nihal.demo.todolist.dto.TodoResponse;
import com.nihal.demo.todolist.dto.TodoRequest;

@Service
public class TodoService {
    @Autowired
    private TodoRepository todoRepository;

    private TodoResponse toResponse(Todo todo) {
        return new TodoResponse(todo.getId(), todo.getTitle(), todo.isCompleted());
    }

    public List<TodoResponse> getAllTodos() {
        return todoRepository.findAll()
            .stream()
            .map(this::toResponse)
            .toList();
    }

    public TodoResponse getTodoById(Long id) {
        return toResponse(todoRepository.findById(id).orElseThrow(() -> new RuntimeException("Todo not found")));
    }

    public List<TodoResponse> getByCompleted() {
        return todoRepository.findByCompleted(true)
            .stream()
            .map(this::toResponse)
            .toList();
    }

    public TodoResponse createTodo(TodoRequest todoRequest) {
        return toResponse(todoRepository.save(todoRequest.toTodo()));
    }

    public TodoResponse updateTodo(Long id, TodoRequest todoRequest) {
        Todo existingTodo = todoRepository.findById(id).orElseThrow(() -> new RuntimeException("Todo not found"));
        existingTodo.setTitle(todoRequest.getTitle());
        existingTodo.setCompleted(todoRequest.isCompleted());
        return toResponse(todoRepository.save(existingTodo));
    }

    public void deleteTodo(Long id) {
        todoRepository.deleteById(id);
    }
}
