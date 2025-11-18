import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './presentation/App';
import { Toaster } from 'react-hot-toast';

const queryClient = new QueryClient();


createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <App />
    <Toaster 
            position="top-center"
            toastOptions={{
                success: {
                    duration: 3000, 
                },
                error: {
                    duration: 5000,
                },
            }}
        />
  </QueryClientProvider>
)
