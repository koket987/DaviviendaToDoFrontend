import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTasks } from '../../hooks/useTasks';
import { validators } from '../../utils/validators';
import { TASK_STATUS, TASK_PRIORITY, STATUS_LABELS, PRIORITY_LABELS } from '../../utils/constants';
import { taskService } from '../../services/taskService';
import '../../styles/TaskForm.css';

const TaskForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { createTask, updateTask } = useTasks();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    prioridad: 'MEDIA',
    estado: 'PENDIENTE',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (isEditMode) {
      loadTask();
    }
  }, [id]);

  const loadTask = async () => {
    try {
      setLoading(true);
      const task = await taskService.getTaskById(id);
      setFormData({
        titulo: task.titulo,
        descripcion: task.descripcion || '',
        prioridad: task.prioridad,
        estado: task.estado,
      });
    } catch (err) {
      setSubmitError('Error al cargar la tarea');
      console.error('Error loading task:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    
    // Limpiar error del campo al escribir
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    // Validar formulario
    const validation = validators.validateTaskForm(formData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setLoading(true);

    try {
      if (isEditMode) {
        await updateTask(id, formData);
        alert('Tarea actualizada exitosamente');
      } else {
        await createTask(formData);
        alert('Tarea creada exitosamente');
      }
      navigate('/');
    } catch (err) {
      setSubmitError(
        isEditMode
          ? 'Error al actualizar la tarea. Por favor, intenta de nuevo.'
          : 'Error al crear la tarea. Por favor, intenta de nuevo.'
      );
      console.error('Error submitting form:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div className="task-form-container">
      <div className="task-form-card">
        <h1>{isEditMode ? 'Editar Tarea' : 'Nueva Tarea'}</h1>
        
        {submitError && (
          <div className="error-banner">{submitError}</div>
        )}

        <form onSubmit={handleSubmit} className="task-form">
          {/* Título */}
          <div className="form-group">
            <label htmlFor="titulo" className="form-label">
              Título <span className="required">*</span>
            </label>
            <input
              type="text"
              id="titulo"
              name="titulo"
              value={formData.titulo}
              onChange={handleChange}
              className={`form-input ${errors.titulo ? 'input-error' : ''}`}
              placeholder="Ej: Revisar documentación del proyecto"
              maxLength={100}
              disabled={loading}
            />
            {errors.titulo && (
              <span className="error-message">{errors.titulo}</span>
            )}
          </div>

          {/* Descripción */}
          <div className="form-group">
            <label htmlFor="descripcion" className="form-label">
              Descripción
            </label>
            <textarea
              id="descripcion"
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              className={`form-textarea ${errors.descripcion ? 'input-error' : ''}`}
              placeholder="Agrega detalles adicionales sobre la tarea..."
              rows={4}
              maxLength={500}
              disabled={loading}
            />
            <div className="char-counter">
              {formData.descripcion.length} / 500 caracteres
            </div>
            {errors.descripcion && (
              <span className="error-message">{errors.descripcion}</span>
            )}
          </div>

          {/* Prioridad */}
          <div className="form-group">
            <label htmlFor="prioridad" className="form-label">
              Prioridad <span className="required">*</span>
            </label>
            <select
              id="prioridad"
              name="prioridad"
              value={formData.prioridad}
              onChange={handleChange}
              className={`form-select ${errors.prioridad ? 'input-error' : ''}`}
              disabled={loading}
            >
              {Object.keys(TASK_PRIORITY).map((key) => (
                <option key={key} value={TASK_PRIORITY[key]}>
                  {PRIORITY_LABELS[key]}
                </option>
              ))}
            </select>
            {errors.prioridad && (
              <span className="error-message">{errors.prioridad}</span>
            )}
          </div>

          {/* Estado (solo en modo edición) */}
          {isEditMode && (
            <div className="form-group">
              <label htmlFor="estado" className="form-label">
                Estado <span className="required">*</span>
              </label>
              <select
                id="estado"
                name="estado"
                value={formData.estado}
                onChange={handleChange}
                className={`form-select ${errors.estado ? 'input-error' : ''}`}
                disabled={loading}
              >
                {Object.keys(TASK_STATUS).map((key) => (
                  <option key={key} value={TASK_STATUS[key]}>
                    {STATUS_LABELS[key]}
                  </option>
                ))}
              </select>
              {errors.estado && (
                <span className="error-message">{errors.estado}</span>
              )}
            </div>
          )}

          {/* Botones */}
          <div className="form-actions">
            <button
              type="button"
              onClick={handleCancel}
              className="btn-cancel"
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-submit"
              disabled={loading}
            >
              {loading ? 'Guardando...' : isEditMode ? 'Actualizar' : 'Crear Tarea'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
