import { AuthProvider } from '@/auth'
import Layout from '@/components/layouts'
import Theme from '@/components/template/Theme'
import Views from '@/views'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { BrowserRouter } from 'react-router-dom'
import appConfig from './configs/app.config'

if (appConfig.enableMock) {
    import('./mock')
}

// Create a client
const queryClient = new QueryClient()

function App() {
    return (
        <Theme>
            <QueryClientProvider client={queryClient}>
                <BrowserRouter>
                    <AuthProvider>
                        <Layout>
                            <Views />
                        </Layout>
                    </AuthProvider>
                </BrowserRouter>
                <ReactQueryDevtools initialIsOpen={false}  buttonPosition='bottom-left'/>
            </QueryClientProvider>
        </Theme>
    )
}

export default App
