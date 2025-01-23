import { Avatar, Badge } from '@/components/ui'
import classNames from '@/utils/classNames'
import React from 'react'
import { Student } from '../util/constant'
import { studentQueryType } from '../util/hook'

interface AvatarCompProps {
    value: studentQueryType
    activeId: string // Ensure `activeId` is passed down as a prop for dynamic rendering
    active: boolean
}

const AvatarComp = ({ value, active, activeId }: AvatarCompProps) => {
    const placeholder =
        value?.gender?.toLowerCase() === 'male'
            ? '/img/avatars/placeholder.png'
            : '/img/avatars/femalePlaceholder.png'

    return (
        <>
            {active ? (
                <Badge
                    className="rounded-full"
                    badgeStyle={{ top: '7px', right: '5px' }}
                    innerClass="bg-emerald-500"
                >
                    <Avatar
                        className={classNames(
                            'group-hover:ring-[4px] ring-primary-mild transition',
                            {
                                'ring-[4px]':
                                    value.admission_number === activeId,
                            },
                        )}
                        src={value.image ? value.image : placeholder}
                    />
                </Badge>
            ) : (
                <Avatar
                    className={classNames(
                        'group-hover:ring-[4px] ring-primary transition',
                        {
                            'ring-[4px]': value.admission_number === activeId,
                        },
                    )}
                    src={value.image ? value.image : placeholder}
                />
            )}
        </>
    )
}

export default AvatarComp
