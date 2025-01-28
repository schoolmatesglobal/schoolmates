/////// getSchool
export type GetSchoolD = {
    sch_id: string
    schname: string
    schaddr: string
    schphone: string
    schemail: string
    schmotto: string
    schwebsite: string
    schlogo: string
}
export type GetSchoolAPR = {
    status: string
    message: string
    data: {
        id: string
        attributes: GetSchoolD
    }[]
}

//////// getStudentByClass
export type GetStudentByClassD = {
    id: string | undefined
    new_id: number | undefined
    campus: string | undefined
    campus_type: string | undefined
    surname: string | undefined
    firstname: string | undefined
    middlename: string | undefined
    admission_number: string | undefined
    username: string | undefined
    genotype: string | undefined
    blood_group: string | undefined
    gender: string | undefined
    dob: string | undefined
    age: number | undefined
    nationality: string | undefined
    state: string | undefined
    session_admitted: string | undefined
    class: string | undefined
    class_sub_class: string | undefined
    present_class: string | undefined
    sub_class: string
    image: string | undefined
    home_address: string | undefined
    phone_number: string | undefined
    email_address: string | undefined
    status: string | undefined
}
export type GetStudentByClassAPR = {
    status: string
    message: string
    data: {
        id: string
        attributes: GetStudentByClassD
    }[]
}

//////// getSubjectByClass
export type GetSubjectByClassD = {
    id: number
    name: string
}
export type GetSubjectByClassAPR = {
    status: string
    message: string
    data: {
        attributes: {
            campus: string
            class: string
            subject: GetSubjectByClassD[]
        }
    }[]
}

///////getMidTermResult
export type GetMidTermResultD = {
    student_id: string
    student_fullname: string
    admission_number: string
    class_name: string
    period: string
    term: string
    session: string
    result_type: string
    results: {
        subject: string
        score: string
    }[]
    computed_midterm: string
    teacher_comment: string
    teachers: {
        name: string
        signature: string
    }[]
    status: string
}
export type GetMidTermResultAPR = {
    status: string
    message: string
    data: {
        id: string
        attributes: GetMidTermResultD
    }[]
}

////////computeMidTermResult///////////////
export type ComputeMidTermResultD = {
    student_id: string | undefined
    student_fullname: string | undefined
    admission_number: string | undefined
    class_name: string | undefined
    period: string | undefined
    term: string | undefined
    session: string | undefined
    result_type: string | undefined
    results: { subject: string; score: string }[] | undefined
    teacher_comment: string | undefined
    teacher_id: string | number | undefined
}

////////releaseResult ////////
export type ReleaseResultD = {
    period: string | undefined
    term: string | undefined
    session: string | undefined
    students: { student_id: string | undefined }[]
}
