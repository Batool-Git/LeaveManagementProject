import React, { useState } from 'react';
import LeaveRequestService from '../service/LeaveRequestService';
import { useNavigate } from 'react-router-dom';

function ApplyLeaveForm({ empid, managerid }) {
    const leaveRequestService = LeaveRequestService();
    const navigate = useNavigate();

    const initialState = {
        empid: empid || '',
        managerid: managerid || '',
        fromDate: '',
        toDate: '',
        leaveType: '',
        remarks: '',
        numberOfDays: 0,
        leaveStatus: 'APPLIED',
    };

    const [leaveReq, setLeaveReq] = useState(initialState);

    const changeData = (e) => {
        const { name, value } = e.target;
        setLeaveReq(prev => {
            const updated = { ...prev, [name]: value };
            if ((name === 'fromDate' || name === 'toDate') && updated.fromDate && updated.toDate) {
                updated.numberOfDays = calculateDays(updated.fromDate, updated.toDate);
            }
            return updated;
        });
    };

    const submitData = (event) => {
        event.preventDefault();

        if (!leaveReq.fromDate || !leaveReq.toDate) {
            alert("Please select both 'From' and 'To' dates.");
            return;
        }

        if (!leaveReq.leaveType) {
            alert("Please select a leave type.");
            return;
        }

        leaveRequestService.applyForLeave(leaveReq)
            .then(() => {
                alert("Leave applied successfully");
                navigate('/dashboard');
            });
    };

    return (
        <div className='container mt-5'>
            <div className='card shadow mt-4'>
                <div className='card-header bg-warning text-white'>Apply Leave</div>
                <div className='card-body'>
                    <form className='mx-auto' style={{ maxWidth: "500px" }} autoComplete="off">
                        <div className='mb-2'>
                            <label className='form-label'>From</label>
                            <input type='date' name='fromDate' value={leaveReq.fromDate} onChange={changeData} className='form-control' />
                        </div>
                        <div className='mb-2'>
                            <label className='form-label'>To</label>
                            <input type='date' name='toDate' value={leaveReq.toDate} onChange={changeData} className='form-control' />
                        </div>
                        <div className="mb-2">
                            <label>Type</label>
                            <select name="leaveType" value={leaveReq.leaveType} onChange={changeData} className="form-select">
                                <option value="" disabled>Select Leave Type</option>
                                <option value="CASUAL">Casual</option>
                                <option value="MEDICAL">Medical</option>
                            </select>
                        </div>
                        <div className="mb-2">
                            <label>Remarks</label>
                            <textarea name="remarks" value={leaveReq.remarks} onChange={changeData} className="form-control" />
                        </div>
                        <div className="mb-2">
                            <label>Number of Days</label>
                            <input type="number" name="numberOfDays" value={leaveReq.numberOfDays} readOnly className="form-control" />
                        </div>
                        <div className="d-flex justify-content-between">
                            <button className="btn btn-success" onClick={submitData}>Apply</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

// Helper function to calculate number of days
function calculateDays(start, end) {
    const sd = new Date(start);
    const ed = new Date(end);
    const diff = ed - sd;
    return diff > 0 ? Math.floor(diff / (1000 * 60 * 60 * 24)) + 1 : 0;
}

export default ApplyLeaveForm;
