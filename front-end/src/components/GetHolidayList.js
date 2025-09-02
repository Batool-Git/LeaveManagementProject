import React, { useEffect, useState } from 'react';
import HolidayListService from '../service/HolidayListService';

function GetHolidayList() {
  const service = HolidayListService();
  const [holidays, setHolidays] = useState([]);

  useEffect(() => {
    getHolidayList();
  }, []);

  const getHolidayList = () => {
    service.getHolidays().then((response) => {
      setHolidays(response.data);
    });
  };

  const formatDate = (date) => {
    const d = new Date(date);
    return d.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className='container mt-4'>
      <div className='card shadow'>
        <div className="card-header bg-info text-white">Holiday List</div>
        <table className="table table-striped table-hover card-body">
          <thead>
            <tr align="left">
              <th>DATE</th>
              <th>OCCASION</th>
            </tr>
          </thead>
          <tbody>
            {holidays.map(h => (
              <tr key={h.id} align="left">
                <td>{formatDate(h.date)}</td>
                <td>{h.holidayDetails}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default GetHolidayList;
