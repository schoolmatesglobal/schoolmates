import React, { useState, useEffect } from 'react'
import { Dialog, Button, Input, Select } from '@/components/ui'
import { FiPlus, FiX } from 'react-icons/fi'

export type PreschoolSubjectModalProps = {
    open: boolean
    onClose: () => void
    onCreate?: (data: {
        name: string
        category: string
        topics: string[]
    }) => void
    onEdit?: (data: {
        name: string
        category: string
        topics: string[]
    }) => void
    initialValues?: {
        name: string
        category: string
        topics: string[]
    }
    mode?: 'create' | 'edit'
    loading?: boolean
}

const CATEGORY_OPTIONS = [
    { label: 'Evaluation Report', value: 'Evaluation Report' },
    { label: 'Cognitive Development', value: 'Cognitive Development' },
]

const PreschoolSubjectModal: React.FC<PreschoolSubjectModalProps> = ({
    open,
    onClose,
    onCreate,
    onEdit,
    initialValues,
    mode = 'create',
    loading,
}) => {
    const [name, setName] = useState('')
    const [category, setCategory] = useState('')
    const [topics, setTopics] = useState<string[]>([])
    const [topicInput, setTopicInput] = useState('')
    const [error, setError] = useState('')

    useEffect(() => {
        if (open) {
            setName(initialValues?.name || '')
            setCategory(initialValues?.category || '')
            setTopics(initialValues?.topics || [])
            setTopicInput('')
            setError('')
        }
    }, [open, initialValues])

    const handleAddTopic = () => {
        const trimmed = topicInput.trim()
        if (trimmed && !topics.includes(trimmed)) {
            setTopics([...topics, trimmed])
            setTopicInput('')
        }
    }

    const handleRemoveTopic = (topic: string) => {
        setTopics(topics.filter((t) => t !== topic))
    }

    const handleSubmit = () => {
        if (!name.trim()) {
            setError('Subject name is required')
            return
        }
        if (!category) {
            setError('Category is required')
            return
        }
        setError('')
        if (mode === 'edit' && onEdit) {
            onEdit({ name: name.trim(), category, topics })
        } else if (mode === 'create' && onCreate) {
            onCreate({ name: name.trim(), category, topics })
        }
    }

    //     console.log({
    //         name,
    // category,
    // topics,
    //     })

    return (
        <Dialog
            isOpen={open}
            shouldCloseOnOverlayClick={false}
            shouldCloseOnEsc={false}
            onClose={onClose}
        >
            <h4 className="mb-4 font-bold">
                {mode === 'edit'
                    ? 'Edit Preschool Subject'
                    : 'Create Preschool Subject'}
            </h4>
            <div className="space-y-4">
                <div>
                    <label className="block mb-1 font-medium">
                        Subject Name
                    </label>
                    <Input
                        autoFocus
                        value={name}
                        placeholder="Enter subject name"
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div>
                    <label className="block mb-1 font-medium">Category</label>
                    <Select
                        options={CATEGORY_OPTIONS}
                        value={
                            CATEGORY_OPTIONS.find(
                                (o) => o.value === category,
                            ) || null
                        }
                        placeholder="Select category"
                        isSearchable={false}
                        onChange={(opt) => setCategory(opt?.value || '')}
                    />
                </div>
                <div>
                    <label className="block mb-1 font-medium">Topics</label>
                    <div className="flex gap-2">
                        <Input
                            value={topicInput}
                            placeholder="Enter topic"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault()
                                    handleAddTopic()
                                }
                            }}
                            onChange={(e) => setTopicInput(e.target.value)}
                        />
                        <Button
                            type="button"
                            icon={<FiPlus />}
                            disabled={!topicInput.trim()}
                            onClick={handleAddTopic}
                        />
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2 max-h-[200px] overflow-y-auto">
                        {topics.map((topic) => (
                            <span
                                key={topic}
                                className="flex items-center bg-gray-200 rounded px-2 py-1 text-sm"
                            >
                                {topic}
                                <button
                                    type="button"
                                    className="ml-1 text-red-500 hover:text-red-700"
                                    aria-label={`Remove topic ${topic}`}
                                    onClick={() => handleRemoveTopic(topic)}
                                >
                                    <FiX />
                                </button>
                            </span>
                        ))}
                    </div>
                </div>
                {error && <div className="text-red-500 text-sm">{error}</div>}
            </div>
            <div className="flex justify-end gap-2 mt-6">
                <Button variant="plain" onClick={onClose}>
                    Cancel
                </Button>
                <Button
                    variant="solid"
                    loading={loading}
                    disabled={
                        loading || !name || !category || topics.length === 0
                    }
                    onClick={handleSubmit}
                >
                    {mode === 'edit' ? 'Update' : 'Create'}
                </Button>
            </div>
        </Dialog>
    )
}

export default PreschoolSubjectModal
