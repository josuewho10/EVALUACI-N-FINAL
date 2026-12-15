package pe.edu.unac.evaluacion.student;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.Instant;

public final class StudentDtos {
    private StudentDtos() {}
    public record StudentRequest(@NotBlank @Size(max=16) String code, @NotBlank @Size(max=100) String firstName,
                                 @NotBlank @Size(max=100) String lastName, @NotBlank @Email @Size(max=150) String email,
                                 @Size(max=80) String program) {}
    public record StudentResponse(Long id, String code, String firstName, String lastName, String email, String program, Instant createdAt) {
        static StudentResponse from(Student student) { return new StudentResponse(student.getId(), student.getCode(), student.getFirstName(), student.getLastName(), student.getEmail(), student.getProgram(), student.getCreatedAt()); }
    }
}
