import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import { Container } from '@/components/shared'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Button, Card, Input, Select } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { TbArrowNarrowLeft, TbPlus, TbX } from 'react-icons/tb'
import { useNavigate, useParams } from 'react-router-dom'
import { useState } from 'react'
import { useSubjects } from './util/useSubjects'

interface PreschoolSubjectForm {
    name: string
    category: string
    topics: string[]
}

const CATEGORY_OPTIONS = [
    { label: 'Evaluation Report', value: 'Evaluation Report' },
    { label: 'Cognitive Development', value: 'Cognitive Development' },
]

const PreschoolSubjectEditPage = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const {
        updateSubject: {
            mutate: mutateUpdateSubject,
            isPending: updateSubjectPending,
        },
    } = useSubjects()
    const [topicInput, setTopicInput] = useState('')

    const {
        control,
        handleSubmit,
        setValue,
        getValues,
        formState: { errors },
    } = useForm<PreschoolSubjectForm>({
        defaultValues: {
            name: '',
            category: '',
            topics: [],
        },
        resolver: zodResolver({
            parse: (data: unknown) => {
                const d = data as PreschoolSubjectForm
                if (!d.name)
                    return {
                        success: false,
                        error: { message: 'Name is required' },
                    }
                if (!d.category)
                    return {
                        success: false,
                        error: { message: 'Category is required' },
                    }
                return { success: true, data: d }
            },
        } as unknown),
    })

    const handleAddTopic = () => {
        const trimmed = topicInput.trim()
        if (trimmed && !getValues('topics').includes(trimmed)) {
            setValue('topics', [...getValues('topics'), trimmed])
            setTopicInput('')
        }
    }
    const handleRemoveTopic = (topic: string) => {
        setValue(
            'topics',
            getValues('topics').filter((t) => t !== topic),
        )
    }

    const handleUpdate = (values: PreschoolSubjectForm) => {
        if (!id) return // Do not submit if id is undefined
        mutateUpdateSubject(
            { id: id ?? '', ...values },
            {
                onSuccess: () => {
                    toastUtil(
                        'Preschool Subject Updated',
                        'Preschool subject updated successfully',
                        'success',
                    )
                    navigate('/school/academic-setup/preschool-subjects')
                },
                onError: (err) => {
                    console.log({ err })
                    toastUtil(
                        'Preschool Subject Not Updated',
                        'Preschool subject update failed',
                        'danger',
                    )
                },
            },
        )
    }

    const handleBack = () => {
        navigate('/school/academic-setup/preschool-subjects')
    }

    return (
        <form className="" onSubmit={handleSubmit(handleUpdate)}>
            <div className="min-h-[calc(80vh-80px)]">
                <Card className="pt-5 pb-10 px-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Controller
                            name="name"
                            control={control}
                            render={({ field }) => (
                                <div className="flex flex-col space-y-3">
                                    <p className="whitespace-nowrap">
                                        Preschool Subject Name
                                    </p>
                                    <InputWithSkeleton
                                        loading={updateSubjectPending}
                                    >
                                        <Input
                                            type="text"
                                            placeholder="Enter Preschool Subject Name"
                                            value={field.value}
                                            className={classNames({
                                                'ring ring-red-500 focus:ring focus:ring-red-500':
                                                    errors.name,
                                            })}
                                            onChange={field.onChange}
                                        />
                                        {errors.name?.message && (
                                            <p className="text-[13px] text-red-600 mt-[10px] whitespace-nowrap">
                                                {errors.name?.message}
                                            </p>
                                        )}
                                    </InputWithSkeleton>
                                </div>
                            )}
                        />
                        <Controller
                            name="category"
                            control={control}
                            render={({ field }) => (
                                <div className="flex flex-col space-y-3">
                                    <p className="whitespace-nowrap">
                                        Category
                                    </p>
                                    <InputWithSkeleton
                                        loading={updateSubjectPending}
                                    >
                                        <Select
                                            options={CATEGORY_OPTIONS}
                                            value={
                                                CATEGORY_OPTIONS.find(
                                                    (o) =>
                                                        o.value === field.value,
                                                ) || null
                                            }
                                            placeholder="Select category"
                                            isSearchable={false}
                                            onChange={(opt) =>
                                                field.onChange(opt?.value || '')
                                            }
                                        />
                                        {errors.category?.message && (
                                            <p className="text-[13px] text-red-600 mt-[10px] whitespace-nowrap">
                                                {errors.category?.message}
                                            </p>
                                        )}
                                    </InputWithSkeleton>
                                </div>
                            )}
                        />
                        <div className="flex flex-col space-y-3 md:col-span-2">
                            <p className="whitespace-nowrap">Topics</p>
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
                                    onChange={(e) =>
                                        setTopicInput(e.target.value)
                                    }
                                />
                                <Button
                                    type="button"
                                    icon={<TbPlus />}
                                    disabled={!topicInput.trim()}
                                    onClick={handleAddTopic}
                                />
                            </div>
                            <Controller
                                name="topics"
                                control={control}
                                render={({ field }) => (
                                    <div className="mt-2 flex flex-wrap gap-2">
                                        {field.value.map((topic) => (
                                            <span
                                                key={topic}
                                                className="flex items-center bg-gray-200 rounded px-2 py-1 text-sm"
                                            >
                                                {topic}
                                                <button
                                                    type="button"
                                                    className="ml-1 text-red-500 hover:text-red-700"
                                                    aria-label={`Remove topic ${topic}`}
                                                    onClick={() =>
                                                        handleRemoveTopic(topic)
                                                    }
                                                >
                                                    <TbX />
                                                </button>
                                            </span>
                                        ))}
                                    </div>
                                )}
                            />
                        </div>
                    </div>
                </Card>
            </div>
            <BottomStickyBar>
                <Container>
                    <div className="flex items-center justify-between px-8">
                        <Button
                            className="ltr:mr-3 rtl:ml-3"
                            type="button"
                            variant="plain"
                            icon={<TbArrowNarrowLeft />}
                            onClick={handleBack}
                        >
                            Back
                        </Button>
                        <div className="flex items-center">
                            <Button
                                variant="solid"
                                type="submit"
                                className="w-fit md:min-w-[200px]"
                                loading={updateSubjectPending}
                            >
                                Update
                            </Button>
                        </div>
                    </div>
                </Container>
            </BottomStickyBar>
        </form>
    )
}

export default PreschoolSubjectEditPage
