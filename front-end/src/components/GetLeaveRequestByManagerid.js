import React, { useEffect, useState } from 'react';
import LeaveRequestService from '../service/LeaveRequestService';

function GetLeaveRequestByManagerid({ managerid }) {
  const leaveRequestService = LeaveRequestService();
  const [leaveReqList, setLeaveReqList] = useState([]);

  useEffect(() => {
    getLeaveReq(managerid);
  }, [managerid]);

  const getLeaveReq = (managerid) => {
    leaveRequestService.getLeaveRequestByManagerid(managerid).then((response) => {
      setLeaveReqList(response.data);
    });
  };

  const handleVerifyClick = async (event, leave, isApproved) => {
    event.preventDefault();
    const remarks = window.prompt("Enter remarks:", leave.remarks || "");

    leaveRequestService.verifyLeave(leave.id, isApproved, remarks).then(() => {
      alert(`Leave ${isApproved ? "approved" : "rejected"} successfully`);

      // Update state to reflect the new status and remarks
      setLeaveReqList(prevList =>
        prevList.map(l =>
          l.id === leave.id ? { ...l, leaveStatus: isApproved ? 'APPROVED' : 'REJECTED', remarks } : l
        )
      );
    });
  };

  const formatDate = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className='container'>
      <div className="card shadow mt-4">
        <div className="card-header bg-warning text-dark">Leave Requests</div>
        <div className="card-body">
          <table className='table table-striped table-hover'>
            <thead>
              <tr align="left">
                <th>empid</th>
                <th>managerid</th>
                <th>from</th>
                <th>to</th>
                <th>no of days</th>
                <th>leavetype</th>
                <th>dateApplied</th>
                <th>status</th>
                <th>remarks</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leaveReqList.map(l => (
                <tr key={l.id} align="left">
                  <td>{l.empid}</td>
                  <td>{l.managerid}</td>
                  <td>{formatDate(l.fromDate)}</td>
                  <td>{formatDate(l.toDate)}</td>
                  <td>{l.numberOfDays}</td>
                  <td>{l.leaveType}</td>
                  <td>{formatDate(l.dateApplied)}</td>
                  <td>{l.leaveStatus}</td>
                  <td>{l.remarks}</td>
                  <td>
                    {l.leaveStatus === 'APPLIED' && (
                      <>
                        <button onClick={(e) => handleVerifyClick(e, l, true)} className='btn btn-success btn-sm me-1'>Approve</button>
                        <button onClick={(e) => handleVerifyClick(e, l, false)} className='btn btn-danger btn-sm'>Reject</button>
                      </>
                    )}
                    {l.leaveStatus === 'APPROVED' && (
                      <button onClick={(e) => handleVerifyClick(e, l, false)} className='btn btn-danger btn-sm'>Reject</button>
                    )}
                    {(l.leaveStatus === 'CANCELLED' || l.leaveStatus === 'WITHDRAWN' || l.leaveStatus === 'REJECTED') && (
                      <button disabled className='btn btn-secondary btn-sm'>{l.leaveStatus}</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default GetLeaveRequestByManagerid;
