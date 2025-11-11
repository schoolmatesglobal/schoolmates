// import { ComputedActivity } from '@/views/dashboard/results/results-view/util/constant'
// import { ComputedActivity } from '@/views/dashboard/results/results-compute/util/store'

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
    student_id?: string
    student_fullname?: string
    admission_number?: string
    class_name?: string
    period?: string | null
    term?: string | null
    session?: string | null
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
    period: string | undefined | null
    term: string | undefined | null
    session: string | undefined | null
    result_type: string | undefined | null
    results: { subject: string; score: string }[] | undefined
    teacher_comment: string | undefined
    teacher_id: string | number | undefined
}

export type ComputeEndOfTermResultD = {
    student_id: string | undefined
    student_fullname: string | undefined
    admission_number: string | undefined
    class_name: string | undefined
    period: string | null | undefined
    term: string | null | undefined
    session: string | null | undefined
    school_opened: string | undefined
    times_present: string | undefined
    times_absent: string | undefined
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    results: { subject: string; score: string }[] | undefined
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    affective_disposition?: any[]
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    psychomotor_skills?: any[]
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    pupil_report?: any[]
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    psychomotor_performance?: any[]
    teacher_comment: string | undefined
    teacher_id: string | undefined | number
    hos_comment: string | undefined
    hos_id: string | undefined | number
    performance_remark: string | undefined
    // extra_curricular_activities?: ComputedActivity[] | undefined
    abacus: {
        name: string | null | undefined
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    extra_curricular_activities?: any[]
}

////////releaseResult ////////
export type ReleaseResultD = {
    period: string | undefined | null
    term: string | undefined | null
    session: string | undefined | null
    result_type: string | undefined | null
    students: { student_id: string | undefined | null }[]
}

///////getActivities /////////
export type GetActivitiesD = {
    id: number | undefined
    name: string | undefined
}
export type GetActivitiesAPR = {
    status: string
    message: string
    data: GetActivitiesD[]
}

/////getEndOfTermResults ////////
export type GetEndOfTermResultsD = {
    campus: string
    campus_type: string
    student_id: string
    student_fullname: string
    student_image: string
    admission_number: string
    class_name: string
    period: string | null | undefined
    term: string | null | undefined
    session: string | null | undefined
    school_opened: string
    times_present: string
    times_absent: string
    results: {
        subject: string
        score: string
    }[]
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    affective_disposition: any[] // No structure provided
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    psychomotor_skills: any[] // No structure provided
    extra_curricular_activities: {
        name: string
        value: string
    }[]
    abacus: {
        name: string | undefined | null
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    psychomotor_performance: any[] // No structure provided
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    pupil_report: any[] // No structure provided
    teacher_comment: string
    teachers: {
        name: string
        signature: string
    }[]
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    hos: any[] // No structure provided
    performance_remark: string
    hos_comment: string
    hos_fullname: string
    computed_endterm: string
    dos: string
    status: string
}

export type GetEndOfTermResultsAPR = {
    status: string
    message: string
    data: {
        id: string
        attributes: GetEndOfTermResultsD
    }[]
}

////getResultType ////////
export type GetResultTypeD = {
    id: number | undefined
    sch_id: string | undefined
    campus: string | undefined
    midterm: string | undefined
    first_assessment: string | undefined
    second_assessment: string | undefined
    has_two_assessment: number | undefined
    exam: string | undefined
    total: string | undefined
    created_at: string | undefined
    updated_at: string | undefined
}

export type GetResultTypeAPR = {
    status: string
    message: string
    data: GetResultTypeD
}

/////getScoreGrading ///////
export type GetScoreGradingD = {
    score_from?: string
    score_to?: string
    grade?: string
    remark?: string
}

export type GetScoreGradingAPR = {
    status: string
    message: string
    data: {
        id: string
        attributes: GetScoreGradingD
    }[]
}

///////getGradePoint //////
export type GetGradePointsD = {
    id: number
    sch_id: string
    campus: string
    min_mark: string
    max_mark: string
    remark: string
    grade_point: string
    key_range: string
}

export type GetGradePointsAPR = {
    status: boolean
    message: string
    data: GetGradePointsD[]
}

/////getExtraCurricular ///////
export type GetExtraCurricularD = {
    id: number
    name: string
}

export type GetExtraCurricularAPR = {
    status: string
    message: string
    data: GetExtraCurricularD[]
}

////// getSkills
export type GetSkillsD = {
    id: string
    attributes: {
        skill_type: string
        attribute: {
            name: string
        }[]
    }
}

export type GetSkillsAPR = {
    status: string
    message: string
    data: GetSkillsD[]
}

////// getrEPORTS
export type GetReportsD = {
    id: string
    attributes: {
        report_type: string
        attribute: {
            name: string
        }[]
    }
}

export type GetReportsAPR = {
    status: string
    message: string
    data: GetReportsD[]
}

//////getAllClassess

export type GetAllClassesD = {
    id: string
    attributes: {
        campus: string
        class_name: string
        sub_class: string
    }
}

export type GetAllClassesAPR = {
    status: string
    message: string
    data: GetAllClassesD[]
}

///////getCummulativeScore

export type GetCummulativeScoreD = {
    subject: string
    'First Term': number
    'Second Term': number
    'Third Term': number
    'Total Score': number
    'Average Score': number
    Remark: string
    Rank: number
    'Class Average': number
    Highest: string
    Lowest: string
}

export type GetCummulativeScoreAPR = {
    status: string
    message: string
    data: GetCummulativeScoreD[]
}

/////getYearlyClassAverage
export type GetYearlyClassAverageAPR = {
    status: string
    'Class Average': number
    'Student Average': number
    Grade: string
}

///getBroadSheet //////
export type GetBroadSheetD = {
    student_id: number
    class_name: string
    student_fullname: string
    results: {
        subject: string
        total_score: number
    }[]
    student_average: string
    grade: string
}

export type GetBroadSheetTeacher = {
    name: string
    signature: string | null
}

export type GetBroadSheetAPR = {
    status: string
    message: string
    class_name: string
    data: GetBroadSheetD[]
    teacher: GetBroadSheetTeacher[]
}

///// Scores Settings /////
export type GetScoresD = {
    id: number
    label: string
    is_default: number
}

export type GetScoresAPR = {
    status: boolean
    message: string
    data: GetScoresD[]
}

// export type GetScoreSettingsD = {
//     id: number
//     label: string
//     segments: string | number[] // this is a stringified array like "[20,20,60]"
//     is_default: number
// }

export type GetScoreSettingsD = {
    score_option: {
        id: number
        label: string
        segments: string // This is a stringified array like "[20,20,60]"
        assessment_type: number
        is_default: number
    }
    value: string // e.g., "30-10-60"
}

export type GetScoreSettingsAPR = {
    status: boolean
    message: string
    data: GetScoreSettingsD
}

///// Sheet Settings /////
export type GetSheetSectionsD = {
    id: number
    section: string
}

export type GetSheetSectionsAPR = {
    status: boolean
    message: string
    data: GetSheetSectionsD[]
}

export type GetSheetSettingsSection = {
    id: number
    section: string
}

export type GetSheetSettingsD = {
    id: number
    sch_id: string
    campus: string
    period: string
    term: string
    sheet_sections: GetSheetSettingsSection[]
}

export type GetSheetSettingsAPR = {
    status: boolean
    message: string
    data: GetSheetSettingsD
}

//////DYNAMIC RESULT ///////
export type GetDynamicResultD = {
    students: {
        id: number
        attributes: {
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
    }[]
    subjects: {
        attributes: {
            campus: string
            class: string
            subject: {
                id: number
                name: string
            }[]
        }
    }[]
    results: {
        id: string
        attributes: {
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
                subject_average?: number | string
                subject_position?: number | string
            }[]
            computed_midterm: string
            teacher_comment: string
            teachers: {
                name: string
                signature: string
            }[]
            status: string
        }
    }[]
    first_assesment?: {
        id: string
        attributes: {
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
    }[]
    second_assesment?: {
        id: string
        attributes: {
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
    }[]
    third_assesment?: {
        id: string
        attributes: {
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
    }[]
    fourth_assesment?: {
        id: string
        attributes: {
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
    }[]
    midterm?: {
        id: string
        attributes: {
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
    }[]

    grading: {
        id: string
        attributes: {
            score_from: string
            score_to: string
            grade: string
            remark: string
        }
    }[]
    extra_curricular: {
        id: number
        name: string
    }[]
}

export type GetDynamicResultAPR = {
    status: boolean
    message: string
    data: GetDynamicResultD
}

///// RESUMPTION DATES //////
// Data attributes type
export type GetResumptionDateD = {
    id: string
    attributes: {
        session_ends: string
        session_resumes: string
    }
}

// API response type
export type GetResumptionDateAPR = {
    status: boolean
    message: string
    data: GetResumptionDateD
}

//////PRESCHOOL SUBJECTS /////
// Topic type
export type GetPreSchoolSubjectsByClassTopic = {
    name: string
}

/////// PRESCHOOL COMPILED RESULTS ///////

// Subject type
export type GetPreSchoolSubjectsByClassSubject = {
    id: string
    name: string
    category: string
    topic: GetPreSchoolSubjectsByClassTopic[]
}

// Data attributes type
export type GetPreSchoolSubjectsByClassD = {
    id: string
    attributes: {
        class: string
        category: string
        subjects: GetPreSchoolSubjectsByClassSubject[]
    }
}

// API response type
export type GetPreSchoolSubjectsByClassAPR = {
    status: boolean
    message: string
    data: GetPreSchoolSubjectsByClassD[]
}

// Topic with score
export type PreSchoolTopicScore = {
    topic: string
    score: string
}

// Evaluation and Cognitive subjects
export type PreSchoolSubjectEvaluation = {
    subject: string
    topic: PreSchoolTopicScore[]
}

// Extra-curricular activity
export type PreSchoolExtraCurricular = {
    name: string
    value: string
}

// Teacher info
export type PreSchoolTeacher = {
    name: string
    signature: string
}

// Main data structure
export type GetPreSchoolCompiledResultsD = {
    id: string
    attributes: {
        student_id: string
        student_fullname: string
        student_image: string
        admission_number: string
        class_name: string
        period: string
        term: string
        session: string
        school_opened: string
        times_present: string
        times_absent: string
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        results: any // null in the sample; use appropriate type if structure is known
        evaluation_report: PreSchoolSubjectEvaluation[]
        cognitive_development: PreSchoolSubjectEvaluation[]
        extra_curricular_activities: PreSchoolExtraCurricular[]
        teacher_comment: string
        teacher_id: string
        teachers: PreSchoolTeacher[]
        hos_comment: string
        hos_id: string
        hos_fullname: string
        hos_signature: string | null
        status: string
    }
}

// API response type
export type GetPreSchoolCompiledResultsAPR = {
    status: boolean
    message: string
    data: GetPreSchoolCompiledResultsD[]
}

// PreSchool Data Type
export type GetPreSchoolsD = {
    id: string
    attributes: {
        sch_id: string
        campus: string
        name: string
    }
}

// API Response Type
export type GetPreSchoolsAPR = {
    status: string
    message: string
    data: GetPreSchoolsD[]
}

// Detailed data type
export type GetPresSchoolResultsD = {
    id: string
    attributes: {
        student_id: string
        student_fullname: string
        student_image: string
        admission_number: string
        class_name: string
        period: string
        term: string
        session: string
        school_opened: string
        times_present: string
        times_absent: string
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        results: any // Can be updated if the structure of "results" is known
        evaluation_report: {
            subject: string
            topic: {
                topic: string
                score: string
            }[]
        }[]
        cognitive_development: {
            subject: string
            topic: {
                topic: string
                score: string
            }[]
        }[]
        extra_curricular_activities: {
            name: string
            value: string
        }[]
        teacher_comment: string
        teacher_id: string
        teachers: {
            name: string
            signature: string
        }[]
        hos_comment: string
        hos_id: string
        hos_fullname: string
        hos_signature: string | null
        status: string
    }
}

// API response type
export type GetPresSchoolResultsAPR = {
    status: boolean
    message: string
    data: GetPresSchoolResultsD[]
}

// Subject type for getAllSubjects
export type GetSubjectD = {
    id: string
    attributes: {
        class_name: string
        subject: string
    }
}

export type GetAllSubjectsAPR = {
    status: string
    message: string
    data: GetSubjectD[]
}

// getSubjectByClass2
export type GetSubjectByClass2Subject = {
    id: number
    name: string
}
export type GetSubjectByClass2D = {
    campus: string
    class: string
    subject: GetSubjectByClass2Subject[]
}
export type GetSubjectByClass2APR = {
    status: boolean
    message: string
    data: {
        attributes: GetSubjectByClass2D
    }[]
}

/////getCurrentAcademicPeriod //////
export type GetCurrentAcademicPeriodD = {
    id: number
    period: string
    term: string
    session: string
    is_current_period: boolean
}

export type GetCurrentAcademicPeriodAPR = {
    status: boolean
    message: string
    data: GetCurrentAcademicPeriodD
}

/////getAcademicPeriod //////
export type GetAcademicPeriodD = {
    id: number
    period: string
    term: string
    session: string
    is_current_period: boolean
}

export type GetAcademicPeriodAPR = {
    status: boolean
    message: string
    data: GetAcademicPeriodD[]
}

///// Staff APIs /////
export type GetStaffD = {
    sch_id: string
    campus: string
    designation_id: string
    designation: string
    department: string
    surname: string
    firstname: string
    middlename: string
    username: string
    email: string
    phoneno: string
    address: string
    gender: string
    image: string
    class_assigned: string
    campus_type: string
    is_preschool: string
    signature: string
    teacher_type: string
    status: string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    subjects: any[]
    plan: string
}

export type GetAllStaffsAPR = {
    status: boolean
    message: string
    data: {
        id: string
        attributes: GetStaffD
    }[]
    pagination: {
        current_page: number
        last_page: number
        per_page: number
        total: number
        prev_page_url: string | null
        next_page_url: string | null
    }
}

// Single staff details API response type (GET /staff/:id)
export type GetStaffAPR = {
    status: boolean
    message: string
    data: {
        id: string
        attributes: GetStaffD
    }
}

export type AddStaffD = {
    designation_id: string
    teacher_type: string
    department: string
    surname: string
    firstname: string
    middlename: string
    username: string
    email: string
    phoneno: string
    address: string
    gender: string
    campus: string
    class_assigned: string
    signature: string
    image: string
    password: string
}

export type AddStaffAPR = {
    status: boolean
    message: string
    data: {
        id: string
        attributes: GetStaffD
    }
}

export type UpdateStaffAPR = {
    status: boolean
    message: string
    data: {
        id: string
        attributes: GetStaffD
    }
}

export type DeleteStaffAPR = {
    status: boolean
    message: string
}

///// Director of Studies APIs /////
export type AddDirectorOfStudiesD = {
    dos: string
}

export type AddDirectorOfStudiesAPR = {
    status: string
    message: string
    attributes: AddDirectorOfStudiesD
}

export type GetDirectorOfStudiesD = {
    dos: string
}

export type GetDirectorOfStudiesAPR = {
    status: string
    message: string
    attributes: GetDirectorOfStudiesD
}

///// Role APIs /////
export type GetRoleD = {
    id: string
    attributes: {
        designation_name: string
    }
}

export type GetRoleAPR = {
    data: GetRoleD[]
}

///// Designation APIs /////
export type GetDesignationD = {
    id: string
    attributes: {
        designation_name: string
    }
}

export type GetDesignationAPR = {
    data: GetDesignationD[]
}

///// Department APIs /////
export type GetDepartmentD = {
    id: string
    attributes: {
        department_id: string
        department_name: string
    }
}

export type GetAllDepartmentListAPR = {
    status: boolean
    message: string
    data: GetDepartmentD[]
}

/////// Staff Attendance APIs /////
export type GetStaffAttendanceD = {
    staff_id: string
    time_in: string
    date_in: string
    time_out: string
    date_out: string
}

export type GetStaffAttendanceAPR = {
    status: string
    message: string
    data: {
        id: string
        attributes: GetStaffAttendanceD
    }[]
    pagination: {
        current_page: number
        last_page: number
        per_page: number
        prev_page_url: string | null
        next_page_url: string | null
    }
}

export type AddStaffAttendanceD = {
    staff_id: string
    time_in?: string
    date_in?: string
    time_out?: string
    date_out?: string
}

export type AddStaffAttendanceAPR = {
    status: string
    message: string
    data: {
        id: string
        attributes: GetStaffAttendanceD
    }
}

///// getAllCampuses
export type GetCampusD = {
    id: string
    attributes: {
        name: string
        email: string
        image: string
        phoneno: string
        address: string
        state: string
        campus_type: string
        is_preschool: string
        status: string
    }
}
export type GetAllCampusesAPR = {
    status: boolean
    message: string
    data: GetCampusD[]
}

///// Student APIs /////
export type GetStudentD = {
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
    age: number | null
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

export type GetAllStudentsAPR = {
    status: boolean
    message: string
    data: {
        id: number
        attributes: GetStudentD
    }[]
    pagination: {
        current_page: number
        last_page: number
        per_page: number
        total: number
        prev_page_url: string | null
        next_page_url: string | null
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    meta: any[]
}

// Single student details API response type (GET /student/:id)
export type GetStudentAPR = {
    status: boolean
    message: string
    data: {
        id: number
        attributes: GetStudentD
    }
}

export type AddStudentD = {
    surname: string
    firstname: string
    middlename: string
    admission_number: string
    genotype: string
    blood_group: string
    gender: string
    dob: string
    nationality: string
    state: string
    session_admitted: string
    class: string
    present_class: string
    sub_class: string
    image: string
    home_address: string
    phone_number: string
    email_address: string
    campus: string
    password: string
    password_confirmation: string
}

export type AddStudentAPR = {
    status: boolean
    message: string
    data: {
        id: number
        attributes: GetStudentD
    }
}

export type UpdateStudentAPR = {
    status: boolean
    message: string
    data: {
        id: number
        attributes: GetStudentD
    }
}

export type DeleteStudentAPR = {
    status: boolean
    message: string
}

///// Admission Number Settings APIs /////
export type GetAdmissionNoSettingsD = {
    id: number
    sch_id: string
    auto_generate: boolean
    admission_number_initial: string
}

export type GetAdmissionNoSettingsAPR = {
    status: boolean
    message: string
    data: GetAdmissionNoSettingsD
}

export type PostAdmissionNoSettingsD = {
    sch_id: string
    auto_generate: number
    initial: string
}

export type PostAdmissionNoSettingsAPR = {
    status: boolean
    message: string
    data: GetAdmissionNoSettingsD
}

///// Principal Comments APIs /////
export type GetPrincipalCommentD = {
    id: string
    attributes: {
        hos_id: string
        hos_fullname: string
        hos_comment: string
        signature: string
    }
}

export type GetPrincipalCommentsAPR = {
    status: string
    message: string
    data: GetPrincipalCommentD[]
}

export type PostPrincipalCommentD = {
    hos_comment: string
    hos_id: string
}

export type PostPrincipalCommentAPR = {
    status: boolean
    message: string
    data: GetPrincipalCommentD
}

export type UpdatePrincipalCommentAPR = {
    status: boolean
    message: string
    data: GetPrincipalCommentD
}

export type DeletePrincipalCommentAPR = {
    status: boolean
    message: string
}

///// School Population APIs /////
export type GetSchoolPopulationData = {
    male: number
    female: number
    total: number
}

export type GetSchoolPopulationD = {
    staffs: GetSchoolPopulationData
    students: GetSchoolPopulationData
    teachers: GetSchoolPopulationData
    total_school_population: number
}

export type GetSchoolPopulationAPR = {
    status: boolean
    message: string
    data: GetSchoolPopulationD
}

/////// getSubjectByTeacher
export type GetSubjectByTeacherSubject = {
    name: string
}

export type GetSubjectByTeacherD = {
    id: string
    attributes: {
        subject: GetSubjectByTeacherSubject[]
    }
}

export type GetSubjectByTeacherAPR = {
    status: boolean
    message: string
    data: GetSubjectByTeacherD[]
}

/////// getAssignment
export type GetAssignmentAttributes = {
    sch_id: string
    campus: string
    session: string
    staff: string
    question_type: string
    question: string
    question_number: string
    answer: string
    subject_id: string
    subject: string
    option1: string
    option2: string
    option3: string
    option4: string
    total_question: string
    question_mark: string
    total_mark: string
    week: string
    status: string
}

export type GetAssignmentD = {
    id: string
    attributes: GetAssignmentAttributes
}

export type GetAssignmentAPR = {
    status: string
    message: string
    data: GetAssignmentD[]
}

/////// getSubmittedAssignment
export type GetSubmittedAssignmentAttributes = {
    sch_id: string
    campus: string
    session: string
    student: string
    student_id: string
    assignment_id: string
    question_type: string
    question: string
    question_number: string
    answer: string
    subject: string
    subject_id: string
    correct_answer: string
    mark: string
    submitted: string
    total_question: string
    question_mark: string
    total_mark: string
    week: string
    period?: string
    term?: string
    id?: string
}

export type GetSubmittedAssignmentD = {
    id: string
    attributes: GetSubmittedAssignmentAttributes
}

export type GetSubmittedAssignmentAPR = {
    status: boolean
    message: string
    data: GetSubmittedAssignmentD[]
}

/////// getMarkedAssignmentByStudentId
export type GetMarkedAssignmentAttributes = {
    sch_id: string
    campus: string
    period: string
    term: string
    session: string
    student_id: string
    subject_id: string
    assignment_id: string
    question_type: string
    question: string
    question_number: string
    answer: string
    correct_answer: string
    submitted: string
    mark: string
    teacher_mark: string
    total_question: string
    question_mark: string
    total_mark: string
    week: string
}

export type GetMarkedAssignmentD = {
    id: string
    attributes: GetMarkedAssignmentAttributes
}

export type GetMarkedAssignmentAPR = {
    status: boolean
    message: string
    data: GetMarkedAssignmentD[]
}

/////// getBankList
export type GetBankListAttributes = {
    bank_name: string
    account_name: string
    opening_balance: string
    account_number: string
    account_purpose: string
}

export type GetBankListD = {
    id: string
    attributes: GetBankListAttributes
    //eslint-disable-next-line
    payments: any[]
}

export type GetBankListAPR = {
    status: string
    message: string
    data: GetBankListD[]
}

export type PostBankPayload = {
    bank_name: string
    account_name: string
    opening_balance: string
    account_number: string
    account_purpose: string
}

export type UpdateBankPayload = PostBankPayload & {
    id: string
}

export type BankAPR = {
    status: boolean
    message: string
    //eslint-disable-next-line
    data?: any
}

//////// getAllExpectedIncome
export type GetAllExpectedIncomeAPR = {
    status: string
    message: string
    data: number
}

/////// getFeeList
export type GetFeeListD = {
    sch_id: string
    campus: string
    feetype: string
    amount: string
    term: string
    fee_status: string
    category: string
}

export type GetFeeListAPR = {
    status: string
    message: string
    data: {
        id: string
        attributes: GetFeeListD
    }[]
}

//////// getInvoices
export type GetInvoiceFeeD = {
    feetype: string
    amount: string
    discount: string
    discount_amount: string
}

export type GetInvoiceD = {
    sch_id: string
    campus: string
    admission_number: string
    student_id: string
    fullname: string
    class: string
    notation: string
    term: string
    session: string
    invoice_no: string
    fee: GetInvoiceFeeD[]
    due_date: string
}

export type GetInvoicesAPR = {
    status: string
    message: string
    data: {
        id: string
        attributes: GetInvoiceD
    }[]
}

//////// getPayment
export type GetPaymentItemD = {
    id: number
    invoice_id: number
    bank_id: number
    bank_name: string
    account_name: string
    payment_method: string
    amount_paid: string
    total_amount: string
    amount_due: string
    type: string
    status: string
    paid_at: string
}

export type GetPaymentD = {
    sch_id: string
    campus: string
    term: string
    session: string
    student_id: number
    class_name: string
    student_fullname: string
    payment: GetPaymentItemD[]
}

export type GetPaymentAPR = {
    status: string
    message: string
    data: GetPaymentD[]
}

//////// getLessonNoteByClass
export type LessonNoteAttributes = {
    sch_id: string
    campus: string
    term: string
    session: string
    staff_id: number
    class_id: number
    class_name: string
    subject_id: number
    subject: string
    topic: string
    description: string
    file: string
    file_name: string
    submitted_by: string
    week: number
    status: string
    date_submitted: string
    date_approved: string | null
}

export type LessonNoteData = {
    id: string
    attributes: LessonNoteAttributes
}

export type GetLessonNoteByClassAPR = {
    status: boolean
    message: string
    data: LessonNoteData[]
}

/////// getAnnouncements
export type AnnouncementItem = {
    id: number
    priority: string
    title: string | null
    description: string
    status: string
}

export type GetAnnouncementsAPR = {
    status: boolean
    message: string
    data: AnnouncementItem[]
}
