import { Avatar, Badge } from '@/components/ui'
import { GetStudentByClassD } from '@/services/api-types'
import classNames from '@/utils/classNames'

interface AvatarCompProps {
    value: GetStudentByClassD
    activeId: string | null | undefined // Ensure `activeId` is passed down as a prop for dynamic rendering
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
                            'group-hover:ring-[4px] ring-blue-400 transition',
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
                        'group-hover:ring-[4px] ring-blue-400 transition',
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
