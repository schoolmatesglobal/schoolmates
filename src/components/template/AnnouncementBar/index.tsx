import classNames from 'classnames'
import { useEffect, useRef, useState } from 'react'
import { TbX } from 'react-icons/tb'
import { useAnnouncementBar } from './useAnnouncementBar'
import AnnouncementDialog from '@/components/shared/AnnouncementDialog'
import type { AnnouncementItem } from '@/services/api-types'
import { useLocation } from 'react-router-dom'

interface AnnouncementBarProps {
    isVisible?: boolean
    onClose?: () => void
}

const AnnouncementBar = ({
    isVisible = true,
    onClose,
}: AnnouncementBarProps) => {
    const [isOpen, setIsOpen] = useState(isVisible)
    const scrollRef = useRef<HTMLDivElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)
    const animationRef = useRef<number | null>(null)
    const location = useLocation()

    const {
        getAnnouncements: { isLoading: isLoadingAnnouncements, data: anmt },
    } = useAnnouncementBar()

    const announcements = anmt?.LowPriority || []
    const announcements2 = anmt?.MediumPriority || []
    const announcements3 = anmt?.HighPriority || []

    // const announcements = [
    //     '🚀 Exciting News! SchoolMates Global is undergoing a major transformation to serve you better in the upcoming academic session!',
    //     '📚 Enhanced features and improved user experience are coming your way. Stay tuned for the update!',
    // ]

    const combinedAnnouncements = announcements.join(' >>>>>>> ')

    useEffect(() => {
        setIsOpen(isVisible)
    }, [isVisible])

    useEffect(() => {
        if (!isOpen || !scrollRef.current || !containerRef.current) return

        const scrollElement = scrollRef.current
        // const containerElement = containerRef.current
        let scrollPosition = 0
        const scrollSpeed = 1 // pixels per frame

        const animate = () => {
            scrollPosition += scrollSpeed

            // Get the total width of the scrolling content (both copies)
            const totalWidth = scrollElement.scrollWidth
            // Width of single content (half of total since we have duplicated content)
            const singleWidth = totalWidth / 2

            // When we've scrolled past the first copy, reset to create seamless loop
            if (scrollPosition >= singleWidth) {
                scrollPosition = 0
            }

            scrollElement.style.transform = `translateX(-${scrollPosition}px)`
            animationRef.current = requestAnimationFrame(animate)
        }

        // Initialize and start animation
        scrollPosition = 0
        animationRef.current = requestAnimationFrame(animate)

        // Handle window resize
        const handleResize = () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current)
                scrollPosition = 0
                animationRef.current = requestAnimationFrame(animate)
            }
        }

        window.addEventListener('resize', handleResize)

        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current)
            }
            window.removeEventListener('resize', handleResize)
        }
    }, [isOpen, combinedAnnouncements])

    const handleClose = () => {
        setIsOpen(false)
        onClose?.()
    }

    console.log({ announcements, announcements2, announcements3 })

    // Dialog state: show on mount when medium/high arrays have values
    const [isAnnouncementDialogOpen, setAnnouncementDialogOpen] =
        useState(false)
    const [activeAnnouncementItem, setActiveAnnouncementItem] =
        useState<AnnouncementItem | null>(null)
    const hasTriggeredDialogRef = useRef(false)

    // For medium priority: show only once on reload/mount (if no high)
    useEffect(() => {
        if (hasTriggeredDialogRef.current) return
        if (isLoadingAnnouncements) return

        const highActiveCount = (announcements3 || []).filter(
            (item) => item.status === 'active',
        ).length
        const mediumActive = (announcements2 || []).filter(
            (item) => item.status === 'active',
        )

        if (highActiveCount === 0 && mediumActive.length > 0) {
            setActiveAnnouncementItem(mediumActive[0])
            setAnnouncementDialogOpen(true)
            hasTriggeredDialogRef.current = true
        }
    }, [isLoadingAnnouncements, announcements2, announcements3])

    // For high priority: show on every route change/navigation
    useEffect(() => {
        if (isLoadingAnnouncements) return
        const highActive = (announcements3 || []).filter(
            (item) => item.status === 'active',
        )
        if (highActive.length > 0) {
            setActiveAnnouncementItem(highActive[0])
            setAnnouncementDialogOpen(true)
        }
    }, [location.pathname, location.search, isLoadingAnnouncements, announcements3])

    return (
        <>
            {activeAnnouncementItem && (
                <AnnouncementDialog
                    announcement={activeAnnouncementItem}
                    isOpen={isAnnouncementDialogOpen}
                    onClose={() => setAnnouncementDialogOpen(false)}
                />
            )}

            {isOpen && !isLoadingAnnouncements && announcements.length > 0 && (
                <div className="bg-gradient-to-r from-[var(--primary)] via-[var(--primary-mild)] to-[var(--primary)] text-white relative overflow-hidden shadow-lg border-b border-[var(--primary-deep)]">
                    <div className="flex items-center h-[42px] md:h-[48px] relative">
                        {/* Background gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 pointer-events-none"></div>

                        {/* Announcement Label */}
                        <div className="flex-shrink-0 px-4 md:px-5 bg-[var(--primary-deep)] bg-opacity-80 h-full flex items-center relative z-10 shadow-lg">
                            <img
                                src="/img/others/bell.png"
                                className="h-[20px] md:h-[20px] w-fit object-contain"
                            />
                            <p className=" hidden ml-[5px] md:inline text-[13px] md:text-[14px] font-bold uppercase tracking-wider text-white/95">
                                NOTICE
                            </p>
                        </div>

                        {/* Scrolling Text Container */}
                        <div
                            ref={containerRef}
                            className="flex-1 overflow-hidden relative z-10"
                        >
                            <div
                                ref={scrollRef}
                                className="whitespace-nowrap will-change-transform"
                            >
                                <span className="inline-block px-6 text-[13px] md:text-[15px] font-normal text-white/95 drop-shadow-sm">
                                    {combinedAnnouncements}
                                </span>
                                <span className="inline-block ml-[50px] px-6 text-[13px] md:text-[15px] font-normal text-white/95 drop-shadow-sm">
                                    {combinedAnnouncements}
                                </span>
                            </div>
                        </div>

                        {/* Close Button */}
                        <button
                            className={classNames(
                                'flex-shrink-0 p-2 md:p-3 bg-white/20 active:bg-white/30 mr-[5px]',
                                'transition-all duration-200 focus:outline-none focus:ring-2',
                                'focus:ring-white/50 rounded-full backdrop-blur-sm relative z-10',
                                'hover:shadow-lg hover:bg-white/10',
                            )}
                            aria-label="Close announcement"
                            onClick={handleClose}
                        >
                            <TbX className="w-4 h-4 md:w-5 md:h-5 drop-shadow-sm" />
                        </button>
                    </div>

                    {/* Animated shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse opacity-30 pointer-events-none"></div>

                    {/* Bottom accent line */}
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
                </div>
            )}
        </>
    )
}

export default AnnouncementBar
