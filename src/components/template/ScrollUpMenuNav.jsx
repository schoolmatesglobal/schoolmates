import classNames from '@/utils/classNames'
import useResponsive from '@/utils/hooks/useResponsive'
import { useEffect, useState } from 'react'
import { MdKeyboardArrowUp, MdKeyboardArrowDown } from 'react-icons/md'

const ScrollUpMenuNav = () => {
    const [isVisible, setIsVisible] = useState(false)
    const [showArrowDown, setShowArrowDown] = useState(true)
    const [shouldDisplay, setShouldDisplay] = useState(true)
    const { larger, smaller } = useResponsive()

    const toggleVisibility = () => {
        const pageHeight = document.documentElement.scrollHeight
        const viewportHeight = window.innerHeight

        if (pageHeight <= 1.1 * viewportHeight) {
            setShouldDisplay(false)
            return
        }

        setShouldDisplay(true)

        if (window.scrollY > 300) {
            setIsVisible(true)
            setShowArrowDown(false)
        } else {
            setIsVisible(false)
            setShowArrowDown(true)
        }
    }

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const scrollToBottom = () => {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
    }

    useEffect(() => {
        toggleVisibility() // Check on mount
        window.addEventListener('scroll', toggleVisibility)
        window.addEventListener('resize', toggleVisibility)

        return () => {
            window.removeEventListener('scroll', toggleVisibility)
            window.removeEventListener('resize', toggleVisibility)
        }
    }, [])

    if (!shouldDisplay) return null

    return (
        <div className="fixed right-[20px] bottom-[75px] md:bottom-[70px] md:right-0 md:mr-[20px] z-50 flex flex-col items-center opacity-[0.8]">
            {/* Scroll Up Button */}
            {isVisible && (
                <div
                    onClick={scrollToTop}
                    className="cursor-pointer transition-opacity opacity-100 text-[30px] lg:text-[38px] rounded-full shadow-lg hover:scale-110 duration-300 bg-blue-100 p-2 text-primary md:p-1 mb-[10px] animate-pulse"
                >
                    <MdKeyboardArrowUp />
                </div>
            )}

            {/* Scroll Down Button */}
            {showArrowDown && (
                <div
                    onClick={scrollToBottom}
                    className="cursor-pointer transition-opacity opacity-100 text-[30px] lg:text-[38px] rounded-full shadow-lg hover:scale-110 duration-300 bg-blue-100 p-2 text-primary md:p-1 mb-[10px] animate-pulse"
                >
                    <MdKeyboardArrowDown />
                </div>
            )}
        </div>
    )
}

export default ScrollUpMenuNav
