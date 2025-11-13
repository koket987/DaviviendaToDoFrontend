import React, { useState } from 'react';
import { useTasks } from '../../hooks/useTasks';
import TaskItem from './TaskItem';
import TaskFilters from './TaskFilters';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorMessage from '../common/ErrorMessage';
import '../../styles/TaskList.css';

const TaskList = () => {
  const { tasks, loading, error, deleteTask, updateTask, loadTasks } = useTasks();
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    search: '',
  });

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta tarea?')) {
      try {
        await deleteTask(id);
        alert('Tarea eliminada exitosamente');
      } catch (err) {
        alert('Error al eliminar la tarea');
      }
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const task = tasks.find(t => t.id === id);
      await updateTask(id, { ...task, estado: newStatus });
    } catch (err) {
      alert('Error al actualizar el estado de la tarea');
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filters.status && task.estado !== filters.status) {
      return false;
    }
    if (filters.priority && task.prioridad !== filters.priority) {
      return false;
    }
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      return (
        task.titulo.toLowerCase().includes(searchLower) ||
        task.descripcion?.toLowerCase().includes(searchLower)
      );
    }
    return true;
  });

  if (loading && tasks.length === 0) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadTasks} />;
  }

  return (
    <div className="task-list-container">
      <div className="task-list-header">
        <h1>Mis Tareas</h1>
        <p>Gestiona y organiza tus tareas de manera eficiente</p>
      </div>

      <TaskFilters filters={filters} onFilterChange={handleFilterChange} />

      {filteredTasks.length === 0 ? (
        <div className="no-tasks">
          <p>No hay tareas que coincidan con los filtros.</p>
          <p>¡Crea tu primera tarea para comenzar!</p>
        </div>
      ) : (
        <div className="task-list">
          {filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onDelete={handleDeleteTask}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      {loading && <div className="loading-overlay">Actualizando...</div>}
    </div>
  );
};

export default TaskList;
