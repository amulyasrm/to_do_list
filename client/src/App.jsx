import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit3, LogOut, CheckCircle, Calendar, FileText } from 'lucide-react';

const API_URL = 'http://localhost:5001/api';

function App() {
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
    const [view, setView] = useState('auth'); // 'auth', 'tasks'
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState({ title: '', description: '', dueDate: '' });
    const [editingTask, setEditingTask] = useState(null);

    useEffect(() => {
        if (user) {
            fetchTasks();
            setView('tasks');
        }
    }, [user]);

    const fetchTasks = async () => {
        try {
            const res = await axios.get(`${API_URL}/tasks/${user.userId}`);
            setTasks(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleAuth = async (e) => {
        e.preventDefault();
        const endpoint = isLogin ? '/auth/login' : '/auth/register';
        try {
            const res = await axios.post(`${API_URL}${endpoint}`, { username, password });
            if (isLogin) {
                localStorage.setItem('user', JSON.stringify(res.data));
                setUser(res.data);
            } else {
                alert("Registration successful! Please login.");
                setIsLogin(true);
            }
        } catch (err) {
            alert(err.response?.data?.message || "Something went wrong");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        setView('auth');
    };

    const addTask = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${API_URL}/tasks/add`, { ...newTask, userId: user.userId });
            setNewTask({ title: '', description: '', dueDate: '' });
            fetchTasks();
        } catch (err) {
            console.error(err);
        }
    };

    const deleteTask = async (id) => {
        try {
            await axios.delete(`${API_URL}/tasks/delete/${id}`);
            fetchTasks();
        } catch (err) {
            console.error(err);
        }
    };

    const updateTaskStatus = async (task) => {
        try {
            await axios.put(`${API_URL}/tasks/update/${task._id}`, { completed: !task.completed });
            fetchTasks();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="min-h-screen p-4 md:p-8 flex justify-center items-start">
            <div className="w-full max-w-2xl">
                <AnimatePresence mode="wait">
                    {view === 'auth' ? (
                        <motion.div
                            key="auth"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="glass-card"
                        >
                            <h1 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                                {isLogin ? 'Student Login' : 'Create Account'}
                            </h1>
                            <form onSubmit={handleAuth}>
                                <input
                                    type="text"
                                    placeholder="Username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                />
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <button type="submit" className="btn-primary w-full mt-2">
                                    {isLogin ? 'Login' : 'Register'}
                                </button>
                            </form>
                            <p className="text-center mt-6 text-slate-400">
                                {isLogin ? "Don't have an account?" : "Already have an account?"}
                                <button
                                    onClick={() => setIsLogin(!isLogin)}
                                    className="ml-2 text-indigo-400 hover:underline font-semibold"
                                >
                                    {isLogin ? 'Sign Up' : 'Login'}
                                </button>
                            </p>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="tasks"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="space-y-6"
                        >
                            {/* Header */}
                            <div className="flex justify-between items-center glass-card !p-6">
                                <div>
                                    <h2 className="text-xl font-bold">Welcome, {user.username}!</h2>
                                    <p className="text-slate-400 text-sm">Manage your academic tasks</p>
                                </div>
                                <button onClick={handleLogout} className="p-2 text-red-400 hover:bg-red-400/10 rounded-full transition-colors">
                                    <LogOut size={24} />
                                </button>
                            </div>

                            {/* Add Task Form */}
                            <div className="glass-card">
                                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                    <Plus size={20} className="text-indigo-400" /> Add New Task
                                </h3>
                                <form onSubmit={addTask} className="space-y-3">
                                    <input
                                        type="text"
                                        placeholder="Task Title"
                                        value={newTask.title}
                                        onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                                        required
                                    />
                                    <textarea
                                        placeholder="Description"
                                        rows="2"
                                        value={newTask.description}
                                        onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                                    />
                                    <input
                                        type="date"
                                        value={newTask.dueDate}
                                        onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                                    />
                                    <button type="submit" className="btn-primary w-full">Add Task</button>
                                </form>
                            </div>

                            {/* Task List */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold px-2">Your Tasks</h3>
                                {tasks.length === 0 && <p className="text-center text-slate-500 py-10">No tasks yet. Start by adding one!</p>}
                                {tasks.map((task) => (
                                    <motion.div
                                        layout
                                        key={task._id}
                                        className={`task-card flex justify-between items-center ${task.completed ? 'opacity-60' : ''}`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <button
                                                onClick={() => updateTaskStatus(task)}
                                                className={`transition-colors ${task.completed ? 'text-green-400' : 'text-slate-600'}`}
                                            >
                                                <CheckCircle size={24} />
                                            </button>
                                            <div>
                                                <h4 className={`font-semibold ${task.completed ? 'line-through' : ''}`}>{task.title}</h4>
                                                <p className="text-sm text-slate-400 flex items-center gap-1">
                                                    <Calendar size={14} /> {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No date'}
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => deleteTask(task._id)}
                                            className="text-slate-500 hover:text-red-400 p-2"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

export default App;
