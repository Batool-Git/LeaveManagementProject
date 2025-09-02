package com.sutherland.lms.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.sutherland.lms.entity.LeaveRequest;
import com.sutherland.lms.service.LeaveRequestService;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/leaverequest")
@CrossOrigin(origins = "http://localhost:3000")
public class LeaveRequestController {

    @Autowired
    private LeaveRequestService leaveRequestService;

    @PostMapping
    public ResponseEntity<LeaveRequest> applyLeaveRequest(@RequestBody LeaveRequest leaveRequest) {
        return ResponseEntity.ok(leaveRequestService.applyLeaveRequest(leaveRequest));
    }

    @PutMapping("/{leaveRequestId}/verify")
    public ResponseEntity<LeaveRequest> verifyLeaveRequest(
            @PathVariable int leaveRequestId,
            @RequestParam boolean approve,
            @RequestParam String remarks) {
        return ResponseEntity.ok(leaveRequestService.verifyLeaveRequest(leaveRequestId, approve, remarks));
    }

    @PutMapping("/{leaveRequestId}/cancel")
    public ResponseEntity<LeaveRequest> cancelLeaveRequest(@PathVariable int leaveRequestId) {
        return ResponseEntity.ok(leaveRequestService.cancelLeaveRequest(leaveRequestId));
    }

    @PutMapping("/{leaveRequestId}/withdraw")
    public ResponseEntity<LeaveRequest> withdrawLeaveRequest(@PathVariable int leaveRequestId) {
        return ResponseEntity.ok(leaveRequestService.withdrawLeaveRequest(leaveRequestId));
    }

    @GetMapping("/{leaveRequestId}")
    public ResponseEntity<Optional<LeaveRequest>> getLeaveRequestById(@PathVariable int leaveRequestId) {
        return ResponseEntity.ok(leaveRequestService.getLeaveRequestById(leaveRequestId));
    }

    @GetMapping("/employee/{empid}")
    public ResponseEntity<List<LeaveRequest>> getLeaveHistoryByEmpId(@PathVariable String empid) {
        return ResponseEntity.ok(leaveRequestService.getLeaveHistoryByEmpid(empid));
    }

    @GetMapping("/manager/{managerid}")
    public ResponseEntity<List<LeaveRequest>> getLeaveRequestByManagerId(@PathVariable String managerid) {
        return ResponseEntity.ok(leaveRequestService.getLeaveHistoryByManagerid(managerid));
    }

//    @GetMapping
//    public ResponseEntity<List<LeaveRequest>> getAllLeaveRequests() {
//        return ResponseEntity.ok(leaveRequestService,getAllLeaveRequests());
//    }
}
