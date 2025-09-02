import React, { useEffect, useState } from 'react';
import LeaveRequestService from '../service/LeaveRequestService';

function GetLeaveHistoryByEmpid({ empid }) {
  const leaveRequestService = LeaveRequestService();
  const [leaveReqList, setLeaveReqList] = useState([]);
  const job = sessionStorage.getItem("job");

  useEffect(() => {
    getLeaveHistory(empid);
  }, [empid]);

  const getLeaveHistory = (empid) => {
    leaveRequestService.getLeaveHistoryByEmpid(empid).then((response) => {
      setLeaveReqList(response.data);
    });
  };

  const handleCancel = (id) => {
    leaveRequestService.cancelLeaveReq(id).then(() => {
      alert("Leave cancelled successfully");
      setLeaveReqList(prevList =>
        prevList.map(l => l.id === id ? { ...l, leaveStatus: 'CANCELLED' } : l)
      );
    });
  };

  const handleWithdraw = (id) => {
    leaveRequestService.withdrawLeave(id).then(() => {
      alert("Leave withdrawn successfully");
      setLeaveReqList(prevList =>
        prevList.map(l => l.id === id ? { ...l, leaveStatus: 'WITHDRAWN' } : l)
      );
    });
  };

  const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString();
  };

  return (
    <div className='container'>
      <div className='card shadow mt-4 mb-4'>
        <div className="card-header bg-success text-white">Leave History</div>
        <div className='card-body'>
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
                <th>Action</th>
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
                    {job !== 'manager' && (
                      <>
                        {l.leaveStatus === 'APPLIED' && (
                          <button onClick={() => handleWithdraw(l.id)} className='btn btn-danger btn-sm me-1'>Withdraw</button>
                        )}
                        {l.leaveStatus === 'APPROVED' && (
                          <button onClick={() => handleCancel(l.id)} className='btn btn-success btn-sm me-1'>Cancel</button>
                        )}
                        {(l.leaveStatus === 'CANCELLED' || l.leaveStatus === 'WITHDRAWN' || l.leaveStatus === 'REJECTED') && (
                          <button disabled className='btn btn-secondary btn-sm'>{l.leaveStatus}</button>
                        )}
                      </>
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

export default GetLeaveHistoryByEmpid;
