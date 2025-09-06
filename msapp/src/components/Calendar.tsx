import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Calendar.css';

const Calendar: React.FC = () => {
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  
  // October 2020 calendar data
  const calendarDays = [
    { date: 27, isOtherMonth: true },
    { date: 28, isOtherMonth: true },
    { date: 29, isOtherMonth: true },
    { date: 30, isOtherMonth: true },
    { date: 1 },
    { date: 2 },
    { date: 3 },
    { date: 4 },
    { date: 5 },
    { date: 6 },
    { date: 7 },
    { date: 8 },
    { date: 9 },
    { date: 10, isActive: true },
    { date: 11 },
    { date: 12 },
    { date: 13 },
    { date: 14 },
    { date: 15 },
    { date: 16 },
    { date: 17 },
    { date: 18 },
    { date: 19 },
    { date: 20 },
    { date: 21 },
    { date: 22 },
    { date: 23 },
    { date: 24 },
    { date: 25 },
    { date: 26 },
    { date: 27 },
    { date: 28 },
    { date: 29 },
    { date: 30 },
    { date: 31 },
    { date: 1, isOtherMonth: true },
    { date: 2, isOtherMonth: true },
    { date: 3, isOtherMonth: true },
    { date: 4, isOtherMonth: true },
    { date: 5, isOtherMonth: true },
    { date: 6, isOtherMonth: true },
    { date: 7, isOtherMonth: true },
  ];

  const tasks = [
    { id: 1, title: 'UI Development', time: '2 days ago', color: '#667eea' },
    { id: 2, title: 'Dashboard Design', time: '4 days ago', color: '#9f7aea' },
    { id: 3, title: 'Landing Page', time: '6 days ago', color: '#667eea' },
  ];

  return (
    <div className="calendar-view">
      <div className="calendar-header">
        <button className="nav-btn">
          <ChevronLeft size={20} />
        </button>
        <h2 className="calendar-title">Oct, 2020</h2>
        <button className="nav-btn">
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="calendar-grid">
        <div className="weekdays">
          {days.map((day, index) => (
            <div key={index} className="weekday">
              {day}
            </div>
          ))}
        </div>

        <div className="dates-grid">
          {calendarDays.map((day, index) => (
            <div
              key={index}
              className={`calendar-date ${day.isOtherMonth ? 'other-month' : ''} ${
                day.isActive ? 'active' : ''
              }`}
            >
              <span>{day.date}</span>
              {day.date === 10 && !day.isOtherMonth && (
                <div className="date-label">Mon</div>
              )}
              {day.date === 11 && !day.isOtherMonth && (
                <div className="date-label">Tue</div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="tasks-section">
        <h3 className="tasks-title">Task</h3>
        <div className="calendar-tasks">
          {tasks.map((task) => (
            <div key={task.id} className="calendar-task">
              <div
                className="task-indicator"
                style={{ backgroundColor: task.color }}
              ></div>
              <div className="task-content">
                <h4>{task.title}</h4>
                <p>{task.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Calendar;