import React, { useState } from 'react';
import HolidayListService from '../service/HolidayListService';

function AddHolidayDetail() {
    const service = HolidayListService();
    const [holiday, setHoliday] = useState({
        holidayDetails: '',
        date: ''   // match the input name
    });

    const changeData = (e) => {
        const { name, value } = e.target;
        setHoliday(prev => ({ ...prev, [name]: value }));
    };

    const submitData = (event) => {
        event.preventDefault();
        if (!holiday.holidayDetails.trim() || !holiday.date) {
            alert("Please enter valid holiday details and date");
            return;
        }

        service.addHoliday(holiday)
               .then(() => {
                   alert("Holiday added successfully");
                   setHoliday({ holidayDetails: '', date: '' }); // clear form
               });
    };

    return (
        <div className='container mt-5'>
            <div className="card shadow">
                <div className="card-header bg-secondary text-white">Add Holiday</div>
                <div className="card-body">
                    <form className='mx-auto' style={{ maxWidth: "500px" }} align="left">
                        <div className='mb-3'>
                            <label className='form-label'>Holiday Details</label>
                            <input 
                                type="text" 
                                name="holidayDetails" 
                                value={holiday.holidayDetails} 
                                onChange={changeData} 
                                className='form-control' 
                                autoComplete="off"
                            />
                        </div>
                        <div className='mb-3'>
                            <label className='form-label'>Holiday Date</label>
                            <input 
                                type="date" 
                                name="date" 
                                value={holiday.date} 
                                onChange={changeData} 
                                className='form-control'
                            />
                        </div>
                        <div className='d-flex justify-content-between'>
                            <button className='btn btn-success' onClick={submitData}>Add</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default AddHolidayDetail;
