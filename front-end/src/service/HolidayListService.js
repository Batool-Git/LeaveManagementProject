import axios from 'axios';
const HOLIDAYLIST_URI = "http://localhost:8484/lms/public-holidays";


function HolidayListService() {

    const getHolidays = () => {
        return axios.get(HOLIDAYLIST_URI);
    };
    const addHoliday = (holiday) => {
        return axios.post(HOLIDAYLIST_URI,holiday);
    };

  return Object.freeze({
    getHolidays, 
    addHoliday
});
}

export default HolidayListService