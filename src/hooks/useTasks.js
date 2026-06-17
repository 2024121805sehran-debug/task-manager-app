import { useState, useEffect } from "react";
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc 
} from "firebase/firestore";
import { db, isDemoMode } from "../firebase";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../contexts/ToastContext";

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();
  const { showToast } = useToast();

  // Load/save functions for Demo Mode
  const getDemoTasks = () => {
    try {
      const allTasks = localStorage.getItem("zentask_demo_tasks");
      return allTasks ? JSON.parse(allTasks) : [];
    } catch {
      return [];
    }
  };

  const saveDemoTasks = (allTasks) => {
    localStorage.setItem("zentask_demo_tasks", JSON.stringify(allTasks));
    // Dispatch a custom event to notify other hooks/components in real-time
    window.dispatchEvent(new Event("zentask_tasks_updated"));
  };

  useEffect(() => {
    if (!currentUser) {
      setTasks([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    if (isDemoMode) {
      const loadLocalTasks = () => {
        const allTasks = getDemoTasks();
        // Filter by user ID
        const userTasks = allTasks.filter(task => task.userId === currentUser.uid);
        // Sort by due date (or creation time)
        userTasks.sort((a, b) => new Date(a.dueDate || 0) - new Date(b.dueDate || 0));
        setTasks(userTasks);
        setLoading(false);
      };

      loadLocalTasks();

      // Listen to the custom event for local real-time updates
      window.addEventListener("zentask_tasks_updated", loadLocalTasks);
      return () => {
        window.removeEventListener("zentask_tasks_updated", loadLocalTasks);
      };
    } else {
      // Real-time Firestore Updates
      try {
        const tasksRef = collection(db, "tasks");
        const q = query(
          tasksRef,
          where("userId", "==", currentUser.uid)
          // Note: If sorting in Firestore, user might need an index.
          // To be safe and avoid query crashes, we can fetch by userId and sort in client memory, or sort by due date.
          // Let's query by userId and sort on the client side to prevent Firebase index errors that could break the app!
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
          const fetchedTasks = snapshot.docs.map(docSnapshot => ({
            id: docSnapshot.id,
            ...docSnapshot.data()
          }));
          
          // Client-side sorting: by dueDate ascending, then priority
          fetchedTasks.sort((a, b) => new Date(a.dueDate || 0) - new Date(b.dueDate || 0));
          
          setTasks(fetchedTasks);
          setLoading(false);
        }, (error) => {
          console.error("Firestore loading error:", error);
          showToast("Failed to sync tasks from cloud.", "error");
          setLoading(false);
        });

        return unsubscribe;
      } catch (err) {
        console.error("Firestore subscription error:", err);
        setLoading(false);
      }
    }
  }, [currentUser, showToast]);

  const addTask = async (taskData) => {
    if (!currentUser) return;

    const newTask = {
      ...taskData,
      userId: currentUser.uid,
      createdAt: new Date().toISOString(),
      status: taskData.status || "pending"
    };

    if (isDemoMode) {
      const allTasks = getDemoTasks();
      const taskWithId = {
        ...newTask,
        id: "task_" + Math.random().toString(36).substr(2, 9)
      };
      allTasks.push(taskWithId);
      saveDemoTasks(allTasks);
      showToast("Task created successfully (Demo)!", "success");
      return taskWithId;
    } else {
      try {
        const tasksRef = collection(db, "tasks");
        const docRef = await addDoc(tasksRef, newTask);
        showToast("Task created successfully!", "success");
        return { id: docRef.id, ...newTask };
      } catch (error) {
        console.error("Error adding task:", error);
        showToast("Failed to create task.", "error");
        throw error;
      }
    }
  };

  const updateTask = async (taskId, updatedData) => {
    if (isDemoMode) {
      const allTasks = getDemoTasks();
      const index = allTasks.findIndex(t => t.id === taskId);
      if (index !== -1) {
        allTasks[index] = { ...allTasks[index], ...updatedData };
        saveDemoTasks(allTasks);
        showToast("Task updated (Demo)!", "success");
      }
      return;
    } else {
      try {
        const taskDocRef = doc(db, "tasks", taskId);
        await updateDoc(taskDocRef, updatedData);
        showToast("Task updated successfully!", "success");
      } catch (error) {
        console.error("Error updating task:", error);
        showToast("Failed to update task.", "error");
        throw error;
      }
    }
  };

  const deleteTask = async (taskId) => {
    if (isDemoMode) {
      const allTasks = getDemoTasks();
      const filtered = allTasks.filter(t => t.id !== taskId);
      saveDemoTasks(filtered);
      showToast("Task deleted (Demo).", "warning");
      return;
    } else {
      try {
        const taskDocRef = doc(db, "tasks", taskId);
        await deleteDoc(taskDocRef);
        showToast("Task deleted successfully.", "warning");
      } catch (error) {
        console.error("Error deleting task:", error);
        showToast("Failed to delete task.", "error");
        throw error;
      }
    }
  };

  return {
    tasks,
    loading,
    addTask,
    updateTask,
    deleteTask
  };
};
