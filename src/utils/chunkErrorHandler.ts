// Global handler for chunk loading errors
export const setupChunkErrorHandler = () => {
    // Handle dynamic import errors
    window.addEventListener('unhandledrejection', (event) => {
        const error = event.reason

        if (
            error &&
            typeof error === 'object' &&
            (error.message?.includes('Loading chunk') ||
                error.message?.includes('ChunkLoadError') ||
                error.name === 'ChunkLoadError')
        ) {
            console.warn('Chunk loading failed, reloading page...', error)

            // Prevent the error from being logged
            event.preventDefault()

            // Clear caches and reload
            if ('caches' in window) {
                caches.keys().then((names) => {
                    names.forEach((name) => {
                        caches.delete(name)
                    })
                })
            }

            // Reload after a short delay
            setTimeout(() => {
                window.location.reload()
            }, 100)
        }
    })

    // Handle script loading errors
    window.addEventListener(
        'error',
        (event) => {
            const target = event.target as HTMLScriptElement

            if (target && target.tagName === 'SCRIPT') {
                const src = target.src
                if (src && (src.includes('chunk') || src.includes('assets'))) {
                    console.warn(
                        'Script chunk failed to load, reloading page...',
                        src,
                    )

                    // Clear caches and reload
                    if ('caches' in window) {
                        caches.keys().then((names) => {
                            names.forEach((name) => {
                                caches.delete(name)
                            })
                        })
                    }

                    setTimeout(() => {
                        window.location.reload()
                    }, 100)
                }
            }
        },
        true,
    )
}

// Retry mechanism for dynamic imports
export const retryChunkLoad = async (
    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    importFn: () => Promise<any>,
    retries = 3,
      //eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any> => {
    try {
        return await importFn()
          //eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        if (
            retries > 0 &&
            (error.message?.includes('Loading chunk') ||
                error.message?.includes('ChunkLoadError') ||
                error.name === 'ChunkLoadError')
        ) {
            console.warn(
                `Chunk load failed, retrying... (${retries} attempts left)`,
            )

            // Wait a bit before retrying
            await new Promise((resolve) => setTimeout(resolve, 1000))

            return retryChunkLoad(importFn, retries - 1)
        }
        throw error
    }
}
