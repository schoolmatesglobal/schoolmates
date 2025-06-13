import type { ReactNode, CSSProperties } from 'react'

export interface CommonProps {
    id?: string
    className?: string
    children?: ReactNode
    style?: CSSProperties
}

export type TableQueries = {
    total?: number
    pageIndex?: number
    pageSize?: number
    query?: string
    sort?: {
        order: 'asc' | 'desc' | ''
        key: string | number
    }
}

export type TraslationFn = (
    key: string,
    fallback?: string | Record<string, string | number>,
) => string

export interface OptionType {
    value: string | undefined | null
    label: string | undefined | null
}

export type ScoreSettings = {
    id: number
    assessment_type: number
    is_default: number
    label: string
    segments: number[]
}

export type PreschoolEvaluation = {
    subject: string
    topic: {
        topic: string
        score: string
    }[]
}
