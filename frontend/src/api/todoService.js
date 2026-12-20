import api from './axios';

export const getAllTodos = async () => {
    try {
        const response = await api.get('/');
        return response.data;
    } catch (error) {
        console.error('Error fetching todos:', error);
        throw error;
    }
}

export const getTodoById = async (id) => {
    try {
        const response = await api.get(`/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching todo by id:', error);
        throw error;
    }
}

export const getByCompleted = async () => {
    try {
        const response = await api.get('/completed');
        return response.data;
    } catch (error) {
        console.error('Error fetching completed todos:', error);
        throw error;
    }
}

export const createTodo = async (todoRequest) => {
    try {
        const response = await api.post('/create', todoRequest);
        return response.data;
    } catch (error) {
        console.error('Error creating todo:', error);
        throw error;
    }
}

export const updateTodo = async (id, todoRequest) => {
    try {
        const response = await api.put(`/${id}`, todoRequest);
        return response.data;
    } catch (error) {
        console.error('Error updating todo:', error);
        throw error;
    }
}

export const deleteTodo = async (id) => {
    try {
        const response = await api.delete(`/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error deleting todo:', error);
        throw error;
    }
}