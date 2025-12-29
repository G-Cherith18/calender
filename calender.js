import React, { useState } from "react";

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth(); // 0-11

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay(); // 0-6

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const days = [];

  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={`empty-${i}`} className="h-16"></div>);
  }

  // Actual days
  for (let d = 1; d <= daysInMonth; d++) {
    const isToday =
      d === new Date().getDate() &&
      month === new Date().getMonth() &&
      year === new Date().getFullYear();

    days.push(
      <div
        key={d}
        className={`h-16 flex items-center justify-center rounded-lg cursor-pointer 
        ${isToday ? "bg-blue-600 text-white font-bold" : "bg-gray-100 hover:bg-blue-200"}`}
      >
        {d}
      </div>
    );
  }

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 rounded-2xl shadow-lg bg-white">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <button onClick={prevMonth} className="px-3 py-1 bg-gray-200 rounded">◀</button>
        <h2 className="text-xl font-semibold">
          {monthNames[month]} {year}
        </h2>
        <button onClick={nextMonth} className="px-3 py-1 bg-gray-200 rounded">▶</button>
      </div>

      {/* Week Days */}
      <div className="grid grid-cols-7 text-center font-medium text-gray-600 mb-2">
        <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div>
        <div>Thu</div><div>Fri</div><div>Sat</div>f
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {days}
      </div>
    </div>
  );
};

export default Calendar;
