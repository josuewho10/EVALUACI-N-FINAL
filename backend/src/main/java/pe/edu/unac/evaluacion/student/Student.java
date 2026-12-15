package pe.edu.unac.evaluacion.student;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "students", uniqueConstraints = @UniqueConstraint(name = "uk_student_code", columnNames = "code"))
public class Student {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 16) private String code;
    @Column(nullable = false, length = 100) private String firstName;
    @Column(nullable = false, length = 100) private String lastName;
    @Column(nullable = false, length = 150) private String email;
    @Column(length = 80) private String program;
    @Column(nullable = false, updatable = false) private Instant createdAt = Instant.now();

    protected Student() {}
    public Student(String code, String firstName, String lastName, String email, String program) {
        this.code = code; this.firstName = firstName; this.lastName = lastName; this.email = email; this.program = program;
    }
    public Long getId() { return id; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getProgram() { return program; }
    public void setProgram(String program) { this.program = program; }
    public Instant getCreatedAt() { return createdAt; }
}
