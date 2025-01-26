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
    id: string
    new_id: number
    campus: string
    campus_type: string
    surname: string
    firstname: string
    middlename: string
    admission_number: string
    username: string
    genotype: string
    blood_group: string
    gender: string
    dob: string
    age: number
    nationality: string
    state: string
    session_admitted: string
    class: string
    class_sub_class: string
    present_class: string
    sub_class: string
    image: string
    home_address: string
    phone_number: string
    email_address: string
    status: string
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
