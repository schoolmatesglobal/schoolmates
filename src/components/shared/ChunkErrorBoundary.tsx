import React, { Component, ReactNode } from 'react'

interface Props {
    children: ReactNode
}

interface State {
    hasError: boolean
    error?: Error
}

class ChunkErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props)
        this.state = { hasError: false }
    }

    static getDerivedStateFromError(error: Error): State {
        // Check if it's a chunk loading error
        const isChunkError =
            error.message.includes('Loading chunk') ||
            error.message.includes('ChunkLoadError') ||
            error.message.includes('Loading CSS chunk') ||
            error.name === 'ChunkLoadError'

        return { hasError: isChunkError, error }
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        console.error('Chunk loading error:', error, errorInfo)

        // Check if it's a chunk loading error
        const isChunkError =
            error.message.includes('Loading chunk') ||
            error.message.includes('ChunkLoadError') ||
            error.message.includes('Loading CSS chunk') ||
            error.name === 'ChunkLoadError'

        if (isChunkError) {
            // Clear any cached data and reload
            if ('caches' in window) {
                caches.keys().then((names) => {
                    names.forEach((name) => {
                        caches.delete(name)
                    })
                })
            }

            // Reload the page after a short delay
            setTimeout(() => {
                window.location.reload()
            }, 100)
        }
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="flex flex-col items-center justify-center min-h-screen p-4">
                    <div className="text-center">
                        <h2 className="text-xl font-semibold mb-2">
                            Loading...
                        </h2>
                        <p className="text-gray-600 mb-4">
                            Updating application, please wait...
                        </p>
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-900 mx-auto"></div>
                    </div>
                </div>
            )
        }

        return this.props.children
    }
}

export default ChunkErrorBoundary
