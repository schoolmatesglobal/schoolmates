import { useCallback, useState } from 'react'
import classNames from 'classnames'
import useTimeout from '../hooks/useTimeout'
import CloseButton from '../CloseButton'
import StatusIcon from '../StatusIcon'
import type { CommonProps, TypeAttributes } from '../@types/common'
import type { ReactNode, MouseEvent, Ref } from 'react'
import { HiCheckCircle, HiXCircle } from 'react-icons/hi'
import { TiWarning } from 'react-icons/ti'
import { FaCircleInfo } from 'react-icons/fa6'

export interface NotificationProps extends CommonProps {
    closable?: boolean
    customIcon?: ReactNode | string | boolean
    duration?: number
    onClose?: (e: MouseEvent<HTMLSpanElement>) => void
    ref?: Ref<HTMLDivElement>
    title?: string
    triggerByToast?: boolean
    type?: TypeAttributes.Status
    width?: number | string
}

const Notification = (props: NotificationProps) => {
    const {
        className,
        children,
        closable = false,
        customIcon,
        duration = 2000,
        onClose,
        style,
        ref,
        title,
        triggerByToast,
        type,
        width = 350,
        ...rest
    } = props

    const [display, setDisplay] = useState('show')

    const { clear } = useTimeout(onClose as () => void, duration, duration > 0)

    const handleClose = useCallback(
        (e: MouseEvent<HTMLSpanElement>) => {
            setDisplay('hiding')
            onClose?.(e)
            clear()
            if (!triggerByToast) {
                setTimeout(() => {
                    setDisplay('hide')
                }, 400)
            }
        },
        [onClose, clear, triggerByToast],
    )

    const notificationClass = classNames(
        'notification backdrop-blur-[5px] rounded-[20px] bg-white/30 border-b-[6px]  shadow-xl',
        {
            'border-b-green-500': type === 'success',
            'border-b-red-500': type === 'danger',
            'border-b-yellow-500': type === 'warning',
            'border-b-blue-500': type === 'info',
        },
        className,
    )

    const CustomIcon = (
        <>
            {type === 'success' && (
                <HiCheckCircle className="text-[40px] text-green-500" />
            )}
            {type === 'danger' && (
                <HiXCircle className="text-[40px] text-red-500" />
            )}
            {type === 'warning' && (
                <TiWarning className="text-[40px] text-yellow-500" />
            )}
            {type === 'info' && (
                <FaCircleInfo className="text-[40px] text-blue-500" />
            )}
        </>
    )

    if (display === 'hide') {
        return null
    }

    return (
        <div
            ref={ref}
            {...rest}
            className={notificationClass}
            style={{ width: width, ...style }}
        >
            <div
                className={classNames(
                    'notification-content bg-black/80 rounded-[17px]',
                    !children && 'no-child',
                )}
            >
                {type && !customIcon ? (
                    <div className="mr-3 mt-0.5">
                        <StatusIcon type={type} />
                    </div>
                ) : null}
                {/* {customIcon && <div className="mr-3">{customIcon}</div>} */}
                {customIcon && <div className="mr-3">{CustomIcon}</div>}
                <div className="mr-4">
                    {title && (
                        <div
                            className={classNames(
                                'notification-title text-white',
                                children ? 'mb-2' : '',
                            )}
                        >
                            {title}
                        </div>
                    )}
                    <div
                        className={classNames(
                            'notification-description',
                            !title && children ? 'mt-1' : '',
                        )}
                    >
                        {children}
                    </div>
                </div>
            </div>
            {closable && (
                <CloseButton
                    className="notification-close"
                    absolute={true}
                    onClick={handleClose}
                />
            )}
        </div>
    )
}

export default Notification
