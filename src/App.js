import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useIsAuthenticated } from '@azure/msal-react';
import Login from './components/auth/Login';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Layout from './components/layout/Layout';
import TaskList from './components/Tasks/TaskList';
import TaskForm from './components/Tasks/TaskForm';

function App() {
  const isAuthenticated = useIsAuthenticated();

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={isAuthenticated ? <Navigate to="/" replace /> : <Login />} 
        />
        
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout>
                <TaskList />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/nueva-tarea"
          element={
            <ProtectedRoute>
              <Layout>
                <TaskForm />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/editar-tarea/:id"
          element={
            <ProtectedRoute>
              <Layout>
                <TaskForm />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
