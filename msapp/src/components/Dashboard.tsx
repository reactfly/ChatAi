import React from 'react';
import { Users, Lock, Bell, Calendar, FileText, TrendingUp } from 'lucide-react';
import './Dashboard.css';

interface Task {
  id: number;
  title: string;
  daysAgo: number;
  icon: React.ReactNode;
  locked?: boolean;
}

interface Project {
  id: number;
  name: string;
  description: string;
  date: string;
  color: string;
}

const Dashboard: React.FC = () => {
  const tasks: Task[] = [
    { id: 1, title: 'UI Development', daysAgo: 2, icon: <FileText size={20} />, locked: true },
    { id: 2, title: 'Dashboard', daysAgo: 4, icon: <TrendingUp size={20} />, locked: true },
    { id: 3, title: 'Landing Page', daysAgo: 6, icon: <FileText size={20} />, locked: true },
  ];

  const projects: Project[] = [
    {
      id: 1,
      name: 'Project Z',
      description: 'Back End Development',
      date: 'October 2020',
      color: '#667eea',
    },
    {
      id: 2,
      name: 'Project X',
      description: 'UI Design',
      date: 'November 2020',
      color: '#9f7aea',
    },
  ];

  const progressProjects = [
    { id: 1, name: 'Project Name Here', daysAgo: 2, locked: true },
  ];

  return (
    <div className="dashboard">
      <div className="section-tabs">
        <button className="tab-btn active">My tasks</button>
        <button className="tab-btn">Project</button>
        <button className="tab-btn">Note</button>
      </div>

      <div className="projects-section">
        <div className="projects-grid">
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card"
              style={{ background: project.color }}
            >
              <div className="project-header">
                <Users size={20} color="white" />
                <span className="project-label">Project {project.id === 1 ? 'Z' : 'X'}</span>
              </div>
              <h3 className="project-title">{project.description}</h3>
              <p className="project-date">{project.date}</p>
            </div>
          ))}
        </div>
        <div className="dots-indicator">
          <span className="dot active"></span>
          <span className="dot"></span>
        </div>
      </div>

      <div className="tasks-section">
        <div className="date-header">
          <div className="date-item">
            <span className="date-number">10</span>
            <span className="date-label">Mon</span>
          </div>
          <div className="date-item">
            <span className="date-number">11</span>
            <span className="date-label">Tue</span>
          </div>
        </div>

        <h2 className="section-title">Task</h2>
        <div className="tasks-list">
          {tasks.map((task) => (
            <div key={task.id} className="task-item">
              <div className="task-icon">
                {task.locked ? <Lock size={20} color="#667eea" /> : task.icon}
              </div>
              <div className="task-info">
                <h4 className="task-title">{task.title}</h4>
                <p className="task-time">{task.daysAgo} days ago</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="progress-section">
        <h2 className="section-title">Progress</h2>
        <div className="progress-list">
          {progressProjects.map((project) => (
            <div key={project.id} className="progress-item">
              <div className="progress-icon">
                <Lock size={20} color="#667eea" />
              </div>
              <div className="progress-info">
                <h4 className="progress-title">{project.name}</h4>
                <p className="progress-time">{project.daysAgo} days ago</p>
              </div>
              <button className="progress-more">⋮</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;