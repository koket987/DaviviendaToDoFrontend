import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  STATUS_LABELS, 
  PRIORITY_LABELS, 
  STATUS_COLORS, 
  PRIORITY_COLORS 
} from '../../utils/constants';
import '../../styles/TaskItem.css';

const TaskItem = ({ task, onDelete, onStatusChange }) => {
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate(`/editar-tarea/${task.id}`);
  };

  const handleDelete = () => {
    onDelete(task.id);
  };

  const handleStatusChange = (e) => {
    onStatusChange(task.id, e.target.value);
  };

  const statusColor = STATUS_COLORS[task.estado] || '#6b7280';
  const priorityColor = PRIORITY_COLORS[task.prioridad] || '#6b7280';

  return (
    <div className="task-item">
      <div className="task-item-header">
        <h3 className="task-title">{task.titulo}</h3>
        <div className="task-badges">
          <span 
            className="badge badge-priority" 
            style={{ backgroundColor: priorityColor }}
          >
            {PRIORITY_LABELS[task.prioridad]}
          </span>
          <span 
            className="badge badge-status" 
            style={{ backgroundColor: statusColor }}
          >
            {STATUS_LABELS[task.estado]}
          </span>
        </div>
      </div>

      {task.descripcion && (
        <p className="task-description">{task.descripcion}</p>
      )}

      <div className="task-item-footer">
        <div className="task-status-selector">
          <label htmlFor={`status-${task.id}`}>Estado:</label>
          <select
            id={`status-${task.id}`}
            value={task.estado}
            onChange={handleStatusChange}
            className="status-select"
          >
            <option value="PENDIENTE">Pendiente</option>
            <option value="EN_PROGRESO">En Progreso</option>
            <option value="COMPLETADA">Completada</option>
          </select>
        </div>

        <div className="task-actions">
          <button onClick={handleEdit} className="btn-edit">
            ✏️ Editar
          </button>
          <button onClick={handleDelete} className="btn-delete">
            🗑️ Eliminar
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
