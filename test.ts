       <div className="w-full max-w-2xl">
                    <h5 className="mb-4 text-lg font-bold">
                        {getModalTitle()}
                    </h5>

                    {!isPreviewMode ? (
                        /* Form View */
                        <div className="space-y-[10px]">
                                    {/* Question Input */}
                                    <div className="mb-[0px]">
                                        <ModalLabel>Question</ModalLabel>
                                        <textarea
                                            className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            rows={4}
                                            placeholder="Type the assignment question"
                                            value={questionData.question}
                                            onChange={(e) =>
                                                setQuestionData({
                                                    ...questionData,
                                                    question: e.target.value,
                                                })
                                            }
                                        />
                                    </div>

                                    {/* Answer Input */}
                                    <div className="mb-[0px]">
                                        <ModalLabel>Answer</ModalLabel>
                                        <textarea
                                            className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            rows={4}
                                            placeholder="Type the answer to the question"
                                            value={questionData.answer}
                                            onChange={(e) =>
                                                setQuestionData({
                                                    ...questionData,
                                                    answer: e.target.value,
                                                })
                                            }
                                        />
                                    </div>

                                    {/* Image Upload */}
                                    <div className="mb-[0px]">
                                        <ModalLabel>Image (Optional)</ModalLabel>
                                        <div className="flex items-center space-x-2">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageUpload}
                                                className="hidden"
                                                id="image-upload"
                                            />
                                            <label
                                                htmlFor="image-upload"
                                                className="flex items-center px-3 py-2 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50"
                                            >
                                                <HiUpload className="w-4 h-4 mr-2" />
                                                Upload Image
                                            </label>
                                            {imagePreview && (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setQuestionData({
                                                            ...questionData,
                                                            image: '',
                                                        })
                                                        setImagePreview('')
                                                    }}
                                                    className="text-red-500 hover:text-red-700"
                                                >
                                                    Remove
                                                </button>
                                            )}
                                        </div>
                                        {imagePreview && (
                                            <div className="mt-2">
                                                <img
                                                    src={imagePreview}
                                                    alt="Preview"
                                                    className="max-w-full h-32 object-contain border border-gray-200 rounded"
                                                />
                                            </div>
                                        )}
                                    </div>

                                    {/* Mark / Status */}
                                    <div className="mb-[0px] mt-[0px]">
                                        <ModalLabel>Mark / Status</ModalLabel>
                                        <div className="flex items-center justify-between gap-3">
                                            <div className="flex items-center gap-3">
                                                <Input
                                                    type="number"
                                                    placeholder="Mark"
                                                    value={questionData.mark}
                                                    min="1"
                                                    className="w-24 h-[40px]"
                                                    onChange={(e) =>
                                                        setQuestionData({
                                                            ...questionData,
                                                            mark: e.target.value,
                                                        })
                                                    }
                                                />
                                                <span className="text-sm text-gray-500">
                                                    Question Mark
                                                </span>
                                            </div>
                                            {isEditMode && (
                                                <Switcher
                                                    checked={questionStatus === 'published'}
                                                    onChange={(checked) =>
                                                        setQuestionStatus(
                                                            checked ? 'published' : 'unpublished',
                                                        )
                                                    }
                                                    checkedContent="Published"
                                                    unCheckedContent="Unpublished"
                                                />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                /* Preview View */
                                <div className="space-y-4">
                                    <div>
                                        <ModalLabel text="Questions" />
                                        <p className="text-gray-700">{questionData.question}</p>
                                    </div>

                                    <div>
                                        <ModalLabel text="Answer" />
                                        <p className="text-gray-700">{questionData.answer}</p>
                                    </div>

                                    {imagePreview && (
                                        <div>
                                            <ModalLabel text="Image" />
                                            <img
                                                src={imagePreview}
                                                alt="Question Image"
                                                className="max-w-full h-48 object-contain border border-gray-200 rounded"
                                            />
                                        </div>
                                    )}

                                    <div>
                                        <ModalLabel text="Mark" />
                                        <p className="text-gray-700">{questionData.mark} mk(s)</p>
                                    </div>
                                </div>
                            )}

                        {/* Modal Footer */}
                        <div className="px-6 py-4 border-t border-gray-200">
                            {!isPreviewMode ? (
                                <div className="flex justify-end space-x-2">
                                    <Button
                                        variant="plain"
                                        onClick={() => {
                                            setIsModalOpen(false)
                                            setIsPreviewMode(false)
                                            setIsEditMode(false)
                                            setQuestionData(theoryQuestionDataAtom)
                                            setImagePreview('')
                                            setEditingQuestionId('')
                                        }}
                                    >
                                        CANCEL
                                    </Button>
                                    <Button
                                        variant="solid"
                                        onClick={() => setIsPreviewMode(true)}
                                        disabled={
                                            !questionData.question.trim() ||
                                            !questionData.answer.trim() ||
                                            !questionData.mark.trim()
                                        }
                                    >
                                        PREVIEW
                                    </Button>
                                </div>
                            ) : (
                                <div className="flex justify-end space-x-2">
                                    <Button
                                        variant="plain"
                                        onClick={() => setIsPreviewMode(false)}
                                    >
                                        BACK
                                    </Button>
                                    <Button
                                        variant="solid"
                                        onClick={handleSubmitQuestion}
                                        loading={
                                            isPendingAddAssignment ||
                                            isPendingEditAssignment
                                        }
                                    >
                                        {isEditMode ? 'UPDATE QUESTION' : 'ADD QUESTION'}
                                    </Button>
                                </div>
                            )}
                        </div>
                    ) : (
                        /* Preview Mode - Add preview content here if needed */
                        <div className="space-y-4">
                            <p>Preview mode content goes here</p>
                        </div>
                    )}
                </div>