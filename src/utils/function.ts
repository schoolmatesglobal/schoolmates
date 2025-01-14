export function toSentenceCase(str: string): string {
    if (!str || typeof str !== 'string') {
        return ''
    }

    // Trim any leading or trailing whitespace
    str = str?.trim()

    // Convert the first character to uppercase and the rest to lowercase
    return str?.charAt(0)?.toUpperCase() + str?.slice(1)?.toLowerCase()
}

export const truncateTexts = (text: string, count: number) => {
    return text?.length > count ? text.slice(0, count) + '...' : text
}
