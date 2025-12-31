package com.school.teacher.controller;

import com.school.teacher.entity.Teacher;
import com.school.teacher.repository.TeacherRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/teachers")
public class TeacherRestController {

    private final TeacherRepository repository;

    public TeacherRestController(TeacherRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Teacher> getAllTeachers() {
        return repository.findAll();
    }

    @PostMapping
    public Teacher addTeacher(@RequestBody Teacher teacher) {
        return repository.save(teacher);
    }

    @PutMapping("/{id}")
    public Teacher updateTeacher(
            @PathVariable Long id,
            @RequestBody Teacher updatedTeacher
    ) {
        Teacher existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));

        existing.setName(updatedTeacher.getName());
        existing.setSubject(updatedTeacher.getSubject());

        return repository.save(existing);
    }

    @DeleteMapping("/{id}")
    public void deleteTeacher(@PathVariable Long id) {
        repository.deleteById(id);
    }
}
