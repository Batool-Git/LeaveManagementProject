package com.sutherland.lms.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sutherland.lms.entity.Employee;
import com.sutherland.lms.entity.LeaveRequest;
import com.sutherland.lms.repository.EmployeeRepository;
import com.sutherland.lms.repository.LeaveRequestRepository;

import java.util.List;
import java.util.Optional;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final LeaveRequestRepository leaveRequestRepository;

    @Autowired
    public EmployeeServiceImpl(EmployeeRepository employeeRepository, LeaveRequestRepository leaveRequestRepository) {
        this.employeeRepository = employeeRepository;
        this.leaveRequestRepository = leaveRequestRepository;
    }

    @Override
    public Employee addEmployee(Employee employee) {
        System.out.println("Adding new employee: " + employee.getEmpid());
        return employeeRepository.save(employee);
    }

    @Override
    public Optional<Employee> getEmployeeById(String empid) {
        System.out.println("Fetching employee by ID: " + empid);
        return employeeRepository.findById(empid);
    }

    @Override
    public List<Employee> getAllEmployees() {
        System.out.println("Fetching all employees");
        return employeeRepository.findAll();
    }

    @Override
    public List<LeaveRequest> getEmployeeLeaveHistory(String empid) {
        System.out.println("Fetching leave history for employee: " + empid);
        return leaveRequestRepository.findByEmpid(empid);
    }

    @Override
    public Employee employeeValidation(Employee employee) {
        System.out.println("Validating employee login for ID: " + employee.getEmpid());

        return employeeRepository.findByEmpidAndPassword(
                employee.getEmpid(), employee.getPassword()
        ).orElseThrow(() -> new RuntimeException(
                "Invalid credentials for employee ID: " + employee.getEmpid()
        ));
    }
}
