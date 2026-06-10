import { useState, useCallback } from 'react';
import { analyzeConversations, getDemoData } from '../lib/api';
import toast from 'react-hot-toast';

const LOADING_STEPS = [
  'Analyzing your conversations...',
  'Detecting priorities...',
  'Identifying deadlines...',
  'Generating smart replies...',
  'Preparing your day...',
];

export const useJarvis = () => {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [inputText, setInputText] = useState('');
  const [activeTab, setActiveTab] = useState('tasks');
  const [completedTasks, setCompletedTasks] = useState(new Set());
  const [completedTodos, setCompletedTodos] = useState(new Set());
  const [copiedReply, setCopiedReply] = useState(null);
  const [activeReply, setActiveReply] = useState(null);

  const startLoadingCycle = useCallback(() => {
    setLoadingStep(0);
    const interval = setInterval(() => {
      setLoadingStep((s) => (s + 1) % LOADING_STEPS.length);
    }, 1400);
    return interval;
  }, []);

  const analyze = useCallback(
    async (useDemo = false) => {
      if (!useDemo && inputText.trim().length < 20) {
        toast.error('Please paste some conversations first');
        return;
      }
      setLoading(true);
      const interval = startLoadingCycle();
      try {
        const result = await analyzeConversations(inputText, useDemo);
        setAnalysis(result);
        setCompletedTasks(new Set());
        setCompletedTodos(new Set());
        setActiveTab('tasks');
        toast.success('Analysis complete!', { icon: '⚡' });
      } catch (err) {
        toast.error(err?.response?.data?.error || 'Analysis failed. Check server connection.');
      } finally {
        clearInterval(interval);
        setLoading(false);
      }
    },
    [inputText, startLoadingCycle]
  );

  const loadDemo = useCallback(async () => {
    try {
      const demo = await getDemoData();
      setInputText(demo.conversationsText);
      setAnalysis(demo.analysis);
      setCompletedTasks(new Set());
      setCompletedTodos(new Set());
      setActiveTab('tasks');
      toast.success('Demo loaded!', { icon: '🎯' });
    } catch {
      // Fallback: trigger server-side demo analysis
      await analyze(true);
    }
  }, [analyze]);

  const toggleTask = useCallback((id) => {
    setCompletedTasks((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const toggleTodo = useCallback((idx) => {
    setCompletedTodos((prev) => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  }, []);

  const copyReply = useCallback((taskId, text) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedReply(taskId);
      toast.success('Copied to clipboard!', { icon: '📋' });
      setTimeout(() => setCopiedReply(null), 2500);
    });
  }, []);

  const pendingCount = analysis
    ? analysis.tasks.filter((t) => !completedTasks.has(t.id)).length
    : 0;

  return {
    analysis,
    loading,
    loadingStep,
    loadingSteps: LOADING_STEPS,
    inputText,
    setInputText,
    activeTab,
    setActiveTab,
    completedTasks,
    completedTodos,
    copiedReply,
    activeReply,
    setActiveReply,
    analyze,
    loadDemo,
    toggleTask,
    toggleTodo,
    copyReply,
    pendingCount,
  };
};
