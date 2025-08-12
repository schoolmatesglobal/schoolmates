import { cloneElement } from 'react'
import type { ReactNode } from 'react'
import type { CommonProps } from '@/@types/common'

interface SplitProps extends CommonProps {
    content?: ReactNode
}

const Split = ({ children, content, ...rest }: SplitProps) => {
    return (
        <div className="grid lg:grid-cols-2 h-full  mb-auto px-[10px] py-0 md:p-6 bg-gray-200 md:bg-white dark:bg-gray-800">
            <div className="bg-no-repeat bg-cover lg:py-6 lg:px-16 flex-col justify-center items-center hidden lg:flex bg-primary rounded-3xl">
                <div className="flex flex-col items-center gap-12">
                    <img
                        className="max-w-[450px] 2xl:max-w-[900px]"
                        src="/img/others/auth-split-img2.png"
                    />
                    <div className="text-center max-w-[550px]">
                        <h1 className="text-neutral">
                            The easiest way to manage your school
                        </h1>
                        <p className="text-neutral opacity-80 mx-auto mt-8 font-semibold">
                            SchoolMates - Elevate Education, Simplify Management
                        </p>
                    </div>
                </div>
            </div>
            <div className="flex flex-col justify-center items-center min-h-full ">
                <div className="w-full xl:max-w-[480px] px-0 md:px-0 max-w-[420px]">
                    <div className="bg-white dark:bg-gray-900/20 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/30 dark:border-gray-700/30 py-[40px] px-[20px] md:p-10 min-h-[500px] flex justify-center items-center">
                        <div className="mb-0 ">{content}</div>
                        {children
                            ? cloneElement(children as React.ReactElement, {
                                  ...rest,
                              })
                            : null}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Split
