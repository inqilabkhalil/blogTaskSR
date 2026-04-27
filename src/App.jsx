import { ThemeProvider } from './theme/ThemeContext';
import BlogsPage from './features/posts/pages/BlogsPage';

const App = () => (
  <ThemeProvider>
    <BlogsPage />
  </ThemeProvider>
);

export default App;
