package com.sutherland.lms.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sutherland.lms.entity.LeaveRequest;
import com.sutherland.lms.entity.LeaveStatus;
import com.sutherland.lms.repository.LeaveRequestRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class LeaveRequestServiceImpl implements LeaveRequestService {

    private final LeaveRequestRepository leaveRequestRepository;

    @Autowired
    public LeaveRequestServiceImpl(LeaveRequestRepository leaveRequestRepository) {
        this.leaveRequestRepository = leaveRequestRepository;
    }

    @Override
    public LeaveRequest applyLeaveRequest(LeaveRequest leaveRequest) {
        leaveRequest.setLeaveStatus(LeaveStatus.APPLIED);
        leaveRequest.setDateApplied(LocalDate.now());
        System.out.println("Applying leave for employee: " + leaveRequest.getEmpid());
        return leaveRequestRepository.save(leaveRequest);
    }

    @Override
    public LeaveRequest verifyLeaveRequest(int leaveRequestId, boolean approve, String remarks) {
        LeaveRequest leaveRequest = leaveRequestRepository.findById(leaveRequestId)
                .orElseThrow(() -> new RuntimeException("Leave request not found with ID: " + leaveRequestId));

        leaveRequest.setLeaveStatus(approve ? LeaveStatus.APPROVED : LeaveStatus.REJECTED);
        leaveRequest.setRemarks(remarks);

        return leaveRequestRepository.save(leaveRequest);
    }

    @Override
    public LeaveRequest cancelLeaveRequest(int leaveRequestId) {
        LeaveRequest leaveRequest = leaveRequestRepository.findById(leaveRequestId)
                .orElseThrow(() -> new RuntimeException("Leave request not found with ID: " + leaveRequestId));

        if (leaveRequest.getLeaveStatus() == LeaveStatus.APPROVED) {
            throw new RuntimeException("Cannot cancel an already approved leave request");
        }

        leaveRequest.setLeaveStatus(LeaveStatus.CANCELLED);
        return leaveRequestRepository.save(leaveRequest);
    }
  
    @Override
    public LeaveRequest withdrawLeaveRequest(int leaveRequestId) {
        LeaveRequest leaveRequest = leaveRequestRepository.findById(leaveRequestId)
                .orElseThrow(() -> new RuntimeException("Leave request not found with ID: " + leaveRequestId));

        if (leaveRequest.getLeaveStatus() == LeaveStatus.APPROVED) {
            throw new RuntimeException("Cannot withdraw an already approved leave request");
        }

        leaveRequest.setLeaveStatus(LeaveStatus.WITHDRAWN);
        return leaveRequestRepository.save(leaveRequest);
    }

    @Override
    public Optional<LeaveRequest> getLeaveRequestById(int leaveRequestId) {
        return leaveRequestRepository.findById(leaveRequestId);
    }

    @Override
    public List<LeaveRequest> getLeaveHistoryByEmpid(String empid) {
        return leaveRequestRepository.findByEmpid(empid);
    }

    @Override
    public List<LeaveRequest> getAllLeaveRequests() {
        return leaveRequestRepository.findAll();
    }

    @Override
    public List<LeaveRequest> getLeaveHistoryByManagerid(String managerid) {
        return leaveRequestRepository.findByManagerid(managerid);
    }
}
