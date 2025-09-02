import React from 'react';
import GetLeaveHistoryByEmpid from './GetLeaveHistoryByEmpid';

function EmployeeDetails({ employee }) {
  if (!employee) return null; // handle undefined

  const { empid, firstName, lastName, mobile, email, job, managerid } = employee;

  return (
    <>
      <div className='container'>
        <div className='card shadow mt-4'>
          <div className='card-header bg-info text-white'>Employee Details</div>
          <div className='card-body' align='left'>
            <div className="row mb-2">
              <div className="col-sm-4 fw-bold">Employee ID:</div>
              <div className="col-sm-8">{empid}</div>
            </div>
            <div className="row mb-2">
              <div className="col-sm-4 fw-bold">First Name:</div>
              <div className="col-sm-8">{firstName}</div>
            </div>
            <div className="row mb-2">
              <div className="col-sm-4 fw-bold">Last Name:</div>
              <div className="col-sm-8">{lastName}</div>
            </div>
            <div className="row mb-2">
              <div className="col-sm-4 fw-bold">Mobile:</div>
              <div className="col-sm-8">{mobile}</div>
            </div>
            <div className="row mb-2">
              <div className="col-sm-4 fw-bold">Email:</div>
              <div className="col-sm-8">{email}</div>
            </div>
            <div className="row mb-2">
              <div className="col-sm-4 fw-bold">Job:</div>
              <div className="col-sm-8">{job}</div>
            </div>
            <div className="row mb-2">
              <div className="col-sm-4 fw-bold">Manager Id:</div>
              <div className="col-sm-8">{managerid}</div>
            </div>
          </div>
        </div>
      </div>
      <GetLeaveHistoryByEmpid empid={empid} />
    </>
  );
}

export default EmployeeDetails;
