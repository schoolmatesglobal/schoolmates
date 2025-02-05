export function toSentenceCase(str: string | undefined): string {
    if (!str || typeof str !== 'string') {
        return ''
    }

    // Trim any leading or trailing whitespace
    str = str.trim()

    // Split the string into words, capitalize each, and join them back together
    return str
        .split(' ')
        .map(
            (word) =>
                word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
        )
        .join(' ')
}

export const uniqueArray = <T>(
    array: T[],
    value: keyof T,
    value2?: keyof T,
): T[] => {
    if (value2) {
        return (
            array.filter(
                (item, index, self) =>
                    index ===
                    self.findIndex(
                        (t) =>
                            String(t[value]).toLowerCase() ===
                                String(item[value]).toLowerCase() &&
                            String(t[value2]).toLowerCase() ===
                                String(item[value2]).toLowerCase(),
                    ),
            ) ?? []
        )
    } else {
        return (
            array.filter(
                (item, index, self) =>
                    index ===
                    self.findIndex(
                        (t) =>
                            String(t[value]).toLowerCase() ===
                            String(item[value]).toLowerCase(),
                    ),
            ) ?? []
        )
    }
}

export const truncateTexts = (text: string, count: number) => {
    return text?.length > count ? text.slice(0, count) + '...' : text
}

export const checkIsPreschool = (isPreschool: string | boolean) => {
    if (typeof isPreschool === 'boolean') {
        return isPreschool
    } else if (isPreschool.toLowerCase() === 'true') {
        return true
    } else if (isPreschool.toLowerCase() === 'false') {
        return false
    }
}
