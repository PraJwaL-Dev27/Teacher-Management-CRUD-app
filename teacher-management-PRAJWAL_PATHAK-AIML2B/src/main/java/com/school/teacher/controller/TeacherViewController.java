
package com.school.teacher.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class TeacherViewController {

    @GetMapping("/teachers")
    public String list() {
        return "teacher-list";
    }
}
