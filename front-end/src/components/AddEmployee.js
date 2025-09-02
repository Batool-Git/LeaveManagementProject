import React, { useState } from 'react';
import EmployeeService from '../service/EmployeeService';
import { useNavigate } from 'react-router-dom';

function AddEmployee() {
    const service = EmployeeService();
    const navigate = useNavigate();

    const [employee, setEmployee] = useState({
        empid: '',
        firstName: '',
        lastName: '',
        mobile: '',
        email: '',
        job: '',
        managerid: '',
        password: ''
    });

    const changeData = (e) => {
        const { name, value } = e.target;
        setEmployee(prev => ({ ...prev, [name]: value }));
    };

    const submitData = (event) => {
        event.preventDefault();
        if (!employee.empid || employee.empid.toString().trim() === '') {
            alert("Invalid employee ID");
            return;
        }
        service.addEmployee(employee)
               .then(() => navigate('/getallemployees'));
    };

    return (
        <div className="container mt-5">
            <div className="card shadow">
                <div className="card-header bg-secondary text-white">Add New Employee</div>
                <div className="card-body">
                    <form className="mx-auto" style={{ maxWidth: "500px" }} align="left">
                        <div className="mb-3">
                            <label className="form-label">Employee ID</label>
                            <input 
                                type="number" 
                                name="empid" 
                                value={employee.empid} 
                                onChange={changeData} 
                                className="form-control" 
                                required 
                                autoComplete="off"
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">First Name</label>
                            <input 
                                type="text" 
                                name="firstName" 
                                value={employee.firstName} 
                                onChange={changeData} 
                                className="form-control" 
                                autoComplete="off"
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Last Name</label>
                            <input 
                                type="text" 
                                name="lastName" 
                                value={employee.lastName} 
                                onChange={changeData} 
                                className="form-control" 
                                autoComplete="off"
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Mobile No</label>
                            <input 
                                type="text" 
                                name="mobile" 
                                value={employee.mobile} 
                                onChange={changeData} 
                                className="form-control" 
                                autoComplete="off"
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input 
                                type="email" 
                                name="email" 
                                value={employee.email} 
                                onChange={changeData} 
                                className="form-control" 
                                autoComplete="off"
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Job</label>
                            <input 
                                type="text" 
                                name="job" 
                                value={employee.job} 
                                onChange={changeData} 
                                className="form-control" 
                                autoComplete="off"
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Manager ID</label>
                            <input 
                                type="text" 
                                name="managerid" 
                                value={employee.managerid} 
                                onChange={changeData} 
                                className="form-control" 
                                autoComplete="off"
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Password</label>
                            <input 
                                type="password" 
                                name="password" 
                                value={employee.password} 
                                onChange={changeData} 
                                className="form-control" 
                                autoComplete="off"
                            />
                        </div>
                        <div className="d-flex justify-content-between">
                            <button className="btn btn-success" onClick={submitData}>Add</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default AddEmployee;
