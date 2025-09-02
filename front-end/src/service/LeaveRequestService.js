import axios from 'axios';

const LEAVEREQUEST_URI = "http://localhost:8484/lms/leaverequest";

function LeaveRequestService() {

    // Apply for leave
    const applyForLeave = (leaveRequest) => {
        return axios.post(`${LEAVEREQUEST_URI}`, leaveRequest);
    };

    // Cancel a leave request
    const cancelLeaveReq = (id) => {
        return axios.put(`${LEAVEREQUEST_URI}/${id}/cancel`);
    };

    // Withdraw a leave request
    const withdrawLeave = (id) => {
        return axios.put(`${LEAVEREQUEST_URI}/${id}/withdraw`);
    };

    // Verify a leave request (approve or reject)
    const verifyLeave = (id, isApproved, remarks) => {
        return axios.put(`${LEAVEREQUEST_URI}/${id}/verify?approve=${isApproved}&remarks=${encodeURIComponent(remarks)}`);
    };

    // Get leave history by employee ID
    const getLeaveHistoryByEmpid = (empid) => {
        return axios.get(`${LEAVEREQUEST_URI}/employee/${empid}`);
    };

    // Get leave requests by manager ID
    const getLeaveRequestByManagerid = (managerid) => {
        return axios.get(`${LEAVEREQUEST_URI}/manager/${managerid}`);
    };

    return Object.freeze({
        applyForLeave,
        cancelLeaveReq,
        withdrawLeave,
        verifyLeave,
        getLeaveHistoryByEmpid,
        getLeaveRequestByManagerid
    });
}

export default LeaveRequestService;
