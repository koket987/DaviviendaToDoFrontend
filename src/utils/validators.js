export const validators = {
  validateTitle: (title) => {
    if (!title || title.trim() === '') {
      return 'El título es requerido';
    }
    if (title.trim().length < 3) {
      return 'El título debe tener al menos 3 caracteres';
    }
    if (title.length > 100) {
      return 'El título no puede exceder 100 caracteres';
    }
    return null;
  },

  validateDescription: (description) => {
    if (description && description.length > 500) {
      return 'La descripción no puede exceder 500 caracteres';
    }
    return null;
  },

  validatePriority: (priority) => {
    const validPriorities = ['BAJA', 'MEDIA', 'ALTA', 'URGENTE'];
    if (!priority) {
      return 'La prioridad es requerida';
    }
    if (!validPriorities.includes(priority)) {
      return 'Prioridad inválida';
    }
    return null;
  },

  validateStatus: (status) => {
    const validStatuses = ['PENDIENTE', 'EN_PROGRESO', 'COMPLETADA'];
    if (!status) {
      return 'El estado es requerido';
    }
    if (!validStatuses.includes(status)) {
      return 'Estado inválido';
    }
    return null;
  },

  validateTaskForm: (taskData) => {
    const errors = {};

    const titleError = validators.validateTitle(taskData.titulo);
    if (titleError) errors.titulo = titleError;

    const descriptionError = validators.validateDescription(taskData.descripcion);
    if (descriptionError) errors.descripcion = descriptionError;

    const priorityError = validators.validatePriority(taskData.prioridad);
    if (priorityError) errors.prioridad = priorityError;

    if (taskData.estado) {
      const statusError = validators.validateStatus(taskData.estado);
      if (statusError) errors.estado = statusError;
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },
};
