import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { ScheduleEntry, Module, TeamMember } from '../types';
import axios from 'axios';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from 'date-fns';
import './CalendarView.css';

const API_BASE_URL = 'http://localhost:5000/api';

interface CalendarViewProps {
  schedule: ScheduleEntry[];
  modules: Module[];
  teamMembers: TeamMember[];
  projectId: string;
  onScheduleAdded: () => void;
  usingMockData?: boolean;
}

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

const CalendarView: React.FC<CalendarViewProps> = ({
  schedule,
  modules,
  teamMembers,
  projectId,
  onScheduleAdded,
  usingMockData = false
}) => {
  const [selectedDate, setSelectedDate] = useState<Value>(new Date());
  const [viewMode, setViewMode] = useState<'day' | 'week'>('week');
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    moduleId: '',
    engineerId: '',
    date: format(new Date(), 'yyyy-MM-dd'),
    hours: '8'
  });

  const handleDateChange = (value: Value) => {
    setSelectedDate(value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (usingMockData) {
      alert('Mock data mode: Changes are not persisted. Start the backend server to save data.');
      setFormData({
        moduleId: '',
        engineerId: '',
        date: format(new Date(), 'yyyy-MM-dd'),
        hours: '8'
      });
      setShowAddForm(false);
      return;
    }
    try {
      await axios.post(`${API_BASE_URL}/schedule`, {
        projectId,
        moduleId: formData.moduleId,
        engineerId: formData.engineerId,
        date: formData.date,
        hours: parseInt(formData.hours)
      });
      setFormData({
        moduleId: '',
        engineerId: '',
        date: format(new Date(), 'yyyy-MM-dd'),
        hours: '8'
      });
      setShowAddForm(false);
      onScheduleAdded();
    } catch (error) {
      console.error('Error adding schedule:', error);
      alert('Failed to add schedule entry');
    }
  };

  const getScheduleForDate = (date: Date) => {
    return schedule.filter(entry => isSameDay(new Date(entry.date), date));
  };

  const getWeekSchedule = () => {
    if (!selectedDate || !(selectedDate instanceof Date)) return [];
    const weekStart = startOfWeek(selectedDate, { weekStartsOn: 1 });
    const weekEnd = endOfWeek(selectedDate, { weekStartsOn: 1 });
    const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });
    
    return weekDays.map(day => ({
      date: day,
      entries: getScheduleForDate(day)
    }));
  };

  const getModuleName = (moduleId: string) => {
    return modules.find(m => m.id === moduleId)?.name || 'Unknown Module';
  };

  const getEngineerName = (engineerId: string) => {
    return teamMembers.find(m => m.id === engineerId)?.name || 'Unknown Engineer';
  };

  const tileContent = ({ date }: { date: Date }) => {
    const daySchedule = getScheduleForDate(date);
    if (daySchedule.length === 0) return null;
    return (
      <div className="calendar-day-indicator">
        {daySchedule.length} module{daySchedule.length > 1 ? 's' : ''}
      </div>
    );
  };

  const weekSchedule = getWeekSchedule();

  return (
    <div className="calendar-view">
      <div className="calendar-header">
        <h2>Development Schedule</h2>
        <div className="view-controls">
          <button
            className={viewMode === 'day' ? 'active' : ''}
            onClick={() => setViewMode('day')}
          >
            Day
          </button>
          <button
            className={viewMode === 'week' ? 'active' : ''}
            onClick={() => setViewMode('week')}
          >
            Week
          </button>
          <button onClick={() => setShowAddForm(!showAddForm)} className="add-button">
            {showAddForm ? 'Cancel' : '+ Add Schedule'}
          </button>
        </div>
      </div>

      {showAddForm && (
        <form onSubmit={handleSubmit} className="schedule-form">
          <select
            value={formData.moduleId}
            onChange={(e) => setFormData({ ...formData, moduleId: e.target.value })}
            required
            className="form-input"
          >
            <option value="">Select Module</option>
            {modules.map(module => (
              <option key={module.id} value={module.id}>{module.name}</option>
            ))}
          </select>
          <select
            value={formData.engineerId}
            onChange={(e) => setFormData({ ...formData, engineerId: e.target.value })}
            required
            className="form-input"
          >
            <option value="">Select Engineer</option>
            {teamMembers
              .filter(m => m.role === 'engineer')
              .map(member => (
                <option key={member.id} value={member.id}>{member.name}</option>
              ))}
          </select>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            required
            className="form-input"
          />
          <input
            type="number"
            min="1"
            max="24"
            value={formData.hours}
            onChange={(e) => setFormData({ ...formData, hours: e.target.value })}
            required
            className="form-input"
            placeholder="Hours"
          />
          <button type="submit" className="submit-button">Add Schedule</button>
        </form>
      )}

      <div className="calendar-container">
        <Calendar
          onChange={handleDateChange}
          value={selectedDate}
          tileContent={tileContent}
          className="react-calendar"
        />
      </div>

      {viewMode === 'week' && (
        <div className="week-schedule">
          <h3>Week View: {selectedDate && format(selectedDate as Date, 'MMM d, yyyy')}</h3>
          <div className="week-days">
            {weekSchedule.map(({ date, entries }) => (
              <div key={date.toISOString()} className="week-day">
                <div className="day-header">
                  <strong>{format(date, 'EEE, MMM d')}</strong>
                  <span className="entry-count">{entries.length} entries</span>
                </div>
                <div className="day-entries">
                  {entries.length === 0 ? (
                    <p className="no-entries">No development scheduled</p>
                  ) : (
                    entries.map(entry => (
                      <div key={entry.id} className="schedule-entry">
                        <div className="entry-module">{getModuleName(entry.moduleId)}</div>
                        <div className="entry-details">
                          <span>{getEngineerName(entry.engineerId)}</span>
                          <span>{entry.hours}h</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {viewMode === 'day' && selectedDate && (
        <div className="day-schedule">
          <h3>Day View: {format(selectedDate as Date, 'EEEE, MMMM d, yyyy')}</h3>
          <div className="day-entries">
            {getScheduleForDate(selectedDate as Date).length === 0 ? (
              <p className="no-entries">No development scheduled for this day</p>
            ) : (
              getScheduleForDate(selectedDate as Date).map(entry => (
                <div key={entry.id} className="schedule-entry">
                  <div className="entry-module">{getModuleName(entry.moduleId)}</div>
                  <div className="entry-details">
                    <span>{getEngineerName(entry.engineerId)}</span>
                    <span>{entry.hours}h</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarView;

