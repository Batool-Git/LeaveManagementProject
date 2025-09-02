import axios from 'axios';

const EMPLOYEE_URI = "http://localhost:8484/lms/employees";

function EmployeeService() {

    const getEmployees = () => {
        return axios.get(EMPLOYEE_URI);
    };

    const addEmployee = (employee) => {
        return axios.post(EMPLOYEE_URI + `/addemployee`, employee);
    };

    const getEmployeeById = (empid) => {
        return axios.get(EMPLOYEE_URI + `/${empid}`);
    };

    const getEmployeeByManagerid = (managerid) => {
        return axios.get(EMPLOYEE_URI`/${managerid}`);
    };

    const loginValidate = async (login) => {
        return await axios.post(EMPLOYEE_URI + "/login", login);
    };

    return Object.freeze({
        getEmployees,
        addEmployee,
        getEmployeeById,
        loginValidate,
        getEmployeeByManagerid
    });
}

export default EmployeeService;
