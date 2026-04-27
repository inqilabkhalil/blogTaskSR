import { useCallback, useState } from 'react';
import { Plus } from 'lucide-react';
import Header from '../../../shared/components/layout/Header/Header';
import LeftSidebar from '../../../shared/components/layout/LeftSidebar/LeftSidebar';
import RightSidebar from '../../../shared/components/layout/RightSidebar/RightSidebar';
import PostList from '../components/PostList/PostList';
import CreatePostModal from '../components/CreatePostModal/CreatePostModal';
import usePosts from '../hooks/usePosts';
import styles from '../../../App.module.css';

const BlogsPage = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalOpen,  setModalOpen]  = useState(false);

  const { posts, loading, error, submitting, createPost, deletePost, setSearchQuery } = usePosts();

  const handleCreate = useCallback(async (data) => {
    await createPost(data);
    setModalOpen(false);
  }, [createPost]);

  return (
    <div className={styles.root}>
      <Header onMenuClick={() => setDrawerOpen(true)} onSearchChange={setSearchQuery} />
      <LeftSidebar open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <main className={styles.main}>
        <PostList posts={posts} loading={loading} error={error} onDelete={deletePost} />
      </main>

      <RightSidebar />

      <button className={styles.fab} onClick={() => setModalOpen(true)} title="Create post">
        <Plus size={24} />
      </button>

      <CreatePostModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreate}
        submitting={submitting}
      />
    </div>
  );
};

export default BlogsPage;
