export function toSentenceCase(str: string): string {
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

export const truncateTexts = (text: string, count: number) => {
    return text?.length > count ? text.slice(0, count) + '...' : text
}
