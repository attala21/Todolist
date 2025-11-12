import React from 'react';
import { Table, Button, Badge } from 'react-bootstrap';

function TaskList({ tasks, deleteTask, showEditForm }) {
  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'High':
        return <Badge bg="danger">🔥 High</Badge>;
      case 'Medium':
        return <Badge bg="warning">⚡ Medium</Badge>;
      case 'Low':
        return <Badge bg="success">🍃 Low</Badge>;
      default:
        return <Badge bg="secondary">Unknown</Badge>;
    }
  };

  const getStatusEmoji = (status) => {
    switch (status) {
      case 'To Do':
        return '📝';
      case 'In Progress':
        return '🚀';
      case 'Done':
        return '✅';
      default:
        return '📦';
    }
  };

  return (
    <Table striped bordered hover responsive className="shadow mt-3">
      <thead className="table-dark">
        <tr>
          <th>#</th>
          <th>Task Name</th>
          <th>Priority</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.length === 0 ? (
          <tr>
            <td colSpan="5" className="text-center text-muted">
              😴 No tasks yet
            </td>
          </tr>
        ) : (
          tasks.map((task, index) => (
            <tr key={task.id}>
              <td>{index + 1}</td>
              <td>{task.name}</td>
              <td>{getPriorityBadge(task.priority)}</td>
              <td>{getStatusEmoji(task.status)} {task.status}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  onClick={() => showEditForm(task)}
                >
                  ✏️ Edit
                </Button>{' '}
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => deleteTask(task.id)}
                >
                  🗑️ Delete
                </Button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </Table>
  );
}

export default TaskList;
