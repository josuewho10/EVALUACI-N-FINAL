package pe.edu.unac.evaluacion.student;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {
    private final StudentService service;
    public StudentController(StudentService service) { this.service = service; }
    @GetMapping public List<StudentDtos.StudentResponse> list() { return service.list(); }
    @GetMapping("/{id}") public StudentDtos.StudentResponse get(@PathVariable Long id) { return service.get(id); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public StudentDtos.StudentResponse create(@Valid @RequestBody StudentDtos.StudentRequest request) { return service.create(request); }
    @PutMapping("/{id}") public StudentDtos.StudentResponse update(@PathVariable Long id, @Valid @RequestBody StudentDtos.StudentRequest request) { return service.update(id, request); }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id) { service.delete(id); }
}
