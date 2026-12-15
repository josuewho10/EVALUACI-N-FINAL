package pe.edu.unac.evaluacion.auth;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "app_users", uniqueConstraints = @UniqueConstraint(name = "uk_user_email", columnNames = "email"))
public class AppUser {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 120) private String name;
    @Column(nullable = false, length = 180) private String email;
    @Column(nullable = false) private String passwordHash;
    @Column(nullable = false, length = 20) private String role = "ADMIN";
    @Column(nullable = false, updatable = false) private Instant createdAt = Instant.now();
    protected AppUser() {}
    public AppUser(String name, String email, String passwordHash) { this.name = name; this.email = email; this.passwordHash = passwordHash; }
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getPasswordHash() { return passwordHash; }
    public String getRole() { return role; }
}
