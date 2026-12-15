package pe.edu.unac.evaluacion.student;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@Service
@Transactional
public class StudentService {
    private final StudentRepository students;
    public StudentService(StudentRepository students) { this.students = students; }
    @Transactional(readOnly=true) public List<StudentDtos.StudentResponse> list() { return students.findAll().stream().map(StudentDtos.StudentResponse::from).toList(); }
    @Transactional(readOnly=true) public StudentDtos.StudentResponse get(Long id) { return StudentDtos.StudentResponse.from(find(id)); }
    public StudentDtos.StudentResponse create(StudentDtos.StudentRequest request) {
        if (students.existsByCode(normalizeCode(request.code()))) throw new ResponseStatusException(HttpStatus.CONFLICT, "El código de estudiante ya existe");
        return StudentDtos.StudentResponse.from(students.save(new Student(normalizeCode(request.code()), request.firstName().trim(), request.lastName().trim(), request.email().trim().toLowerCase(), clean(request.program()))));
    }
    public StudentDtos.StudentResponse update(Long id, StudentDtos.StudentRequest request) {
        Student student = find(id); String code = normalizeCode(request.code());
        if (students.existsByCodeAndIdNot(code, id)) throw new ResponseStatusException(HttpStatus.CONFLICT, "El código de estudiante ya existe");
        student.setCode(code); student.setFirstName(request.firstName().trim()); student.setLastName(request.lastName().trim());
        student.setEmail(request.email().trim().toLowerCase()); student.setProgram(clean(request.program()));
        return StudentDtos.StudentResponse.from(students.save(student));
    }
    public void delete(Long id) { students.delete(find(id)); }
    private Student find(Long id) { return students.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Estudiante no encontrado")); }
    private String normalizeCode(String code) { return code.trim().toUpperCase(); }
    private String clean(String value) { return value == null || value.isBlank() ? null : value.trim(); }
}
