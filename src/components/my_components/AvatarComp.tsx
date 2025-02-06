import { Avatar, Badge } from '@/components/ui'
import { GetStudentByClassD } from '@/services/api-types'
import classNames from '@/utils/classNames'

interface AvatarCompProps {
    value: GetStudentByClassD
    activeId: string | null | undefined
    active: boolean
    loading?: boolean
}

const AvatarComp = ({
    value,
    active,
    activeId,
    loading = false,
}: AvatarCompProps) => {
    const placeholder =
        value?.gender?.toLowerCase() === 'male'
            ? '/img/avatars/placeholder.png'
            : '/img/avatars/femalePlaceholder.png'

    const avatarClass = classNames(
        'group-hover:ring-[4px] ring-blue-400 transition',
        {
            'ring-[4px]': value.admission_number === activeId,
            // 'animate-spin border-[4px] border-blue-400 border-t-transparent rounded-full':
            //     loading && value.admission_number === activeId,
        },
    )

    const avatarElement = (
        <Avatar
            className={avatarClass}
            src={value.image ? value.image : placeholder}
        />
    )

    return active ? (
        <Badge
            className="rounded-full"
            badgeStyle={{ top: '7px', right: '5px' }}
            innerClass="bg-emerald-500"
        >
            {avatarElement}
        </Badge>
    ) : (
        avatarElement
    )
}

export default AvatarComp
