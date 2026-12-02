
package StudentManagement.service;

import StudentManagement.Student;
import StudentManagement.repository.StudentRepository;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // Get all students
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // Get student by ID
    public Optional<Student> getStudentById(int id) {
        return studentRepository.findById(id);
    }

    // Add a student
    public Student addStudent(Student student) {
        return studentRepository.save(student);
    }

    // Update student details
    public Student updateStudent(int id, Student student) {
        student.setId(id);
        return studentRepository.save(student);
    }

    // Delete a student
    public void deleteStudent(int id) {
        studentRepository.deleteById(id);
    }
}
