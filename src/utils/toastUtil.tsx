import { Notification, toast } from "@/components/ui"
import { TypeAttributes } from "@/components/ui/@types/common"
import { notificationOptions } from "@/config"

export const toastUtil = (
    title: string,
    message: string,
    type: TypeAttributes.Status,
) => {
    toast.push(
        <Notification customIcon closable title={title} type={type}>
            <p className="text-[14px] text-white/80">{message}</p>
        </Notification>,
        notificationOptions,
    )
}