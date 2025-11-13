import React from 'react';
import { TASK_STATUS, TASK_PRIORITY, STATUS_LABELS, PRIORITY_LABELS } from '../../utils/constants';
import '../../styles/TaskFilters.css';

const TaskFilters = ({ filters, onFilterChange }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({
      ...filters,
      [name]: value,
    });
  };

  const handleReset = () => {
    onFilterChange({
      status: '',
      priority: '',
      search: '',
    });
  };

  return (
    <div className="task-filters">
      <div className="filter-group">
        <input
          type="text"
          name="search"
          value={filters.search}
          onChange={handleChange}
          placeholder="🔍 Buscar tareas..."
          className="filter-search"
        />
      </div>

      <div className="filter-group">
        <label htmlFor="status-filter">Estado:</label>
        <select
          id="status-filter"
          name="status"
          value={filters.status}
          onChange={handleChange}
          className="filter-select"
        >
          <option value="">Todos</option>
          {Object.keys(TASK_STATUS).map((key) => (
            <option key={key} value={TASK_STATUS[key]}>
              {STATUS_LABELS[key]}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="priority-filter">Prioridad:</label>
        <select
          id="priority-filter"
          name="priority"
          value={filters.priority}
          onChange={handleChange}
          className="filter-select"
        >
          <option value="">Todas</option>
          {Object.keys(TASK_PRIORITY).map((key) => (
            <option key={key} value={TASK_PRIORITY[key]}>
              {PRIORITY_LABELS[key]}
            </option>
          ))}
        </select>
      </div>

      <button onClick={handleReset} className="btn-reset-filters">
        🔄 Limpiar Filtros
      </button>
    </div>
  );
};

export default TaskFilters;
