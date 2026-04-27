import { useState, useEffect, useCallback, useMemo } from 'react';
import { postsApi } from '../services/api';

const usePosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await postsApi.getAll();
      setPosts(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load posts.');
    } finally {
      setLoading(false);
    }
  }, []);

  const createPost = useCallback(async (postData) => {
    setSubmitting(true);
    setError(null);
    try {
      const { data } = await postsApi.create(postData);
      const newPost = { ...data, image: postData.image ?? null };
      setPosts((prev) => [newPost, ...prev]);
      return newPost;
    } finally {
      setSubmitting(false);
    }
  }, []);

  const deletePost = useCallback(async (id) => {
    setError(null);
    await postsApi.delete(id);
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  // useMemo: search/filter always derived from posts without extra re-renders
  const filteredPosts = useMemo(() => {
    if (!searchQuery.trim()) return posts;
    const q = searchQuery.toLowerCase();
    return posts.filter(
      (p) =>
        p.title?.toLowerCase().includes(q) ||
        p.body?.toLowerCase().includes(q)
    );
  }, [posts, searchQuery]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  return {
    posts: filteredPosts,
    loading,
    submitting,
    error,
    searchQuery,
    setSearchQuery,
    fetchPosts,
    createPost,
    deletePost,
  };
};

export default usePosts;
