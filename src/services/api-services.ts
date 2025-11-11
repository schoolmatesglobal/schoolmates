/* eslint-disable @typescript-eslint/no-explicit-any */
import { OptionType } from '@/@types/common'
import { backendAPI } from '@/config'
import { SignInFormSchema } from '@/views/auth/SignIn/components/SignInForm'
import axios from 'axios'
import {
    AddDirectorOfStudiesAPR,
    AddDirectorOfStudiesD,
    AddStaffAttendanceAPR,
    AddStaffAttendanceD,
    AddStudentAPR,
    ComputeEndOfTermResultD,
    ComputeMidTermResultD,
    DeletePrincipalCommentAPR,
    DeleteStudentAPR,
    GetAcademicPeriodAPR,
    GetActivitiesAPR,
    GetAdmissionNoSettingsAPR,
    GetAllCampusesAPR,
    GetAllClassesAPR,
    GetAllDepartmentListAPR,
    GetAllExpectedIncomeAPR,
    GetAllStaffsAPR,
    GetStaffAPR,
    GetAllStudentsAPR,
    GetStudentAPR,
    GetAllSubjectsAPR,
    GetAssignmentAPR,
    GetBankListAPR,
    GetBroadSheetAPR,
    GetCummulativeScoreAPR,
    GetCurrentAcademicPeriodAPR,
    GetDesignationAPR,
    GetDirectorOfStudiesAPR,
    GetDynamicResultAPR,
    GetEndOfTermResultsAPR,
    GetExtraCurricularAPR,
    GetFeeListAPR,
    GetGradePointsAPR,
    GetInvoicesAPR,
    GetMidTermResultAPR,
    GetPaymentAPR,
    GetPreSchoolCompiledResultsAPR,
    GetPreSchoolsAPR,
    GetPreSchoolSubjectsByClassAPR,
    GetPresSchoolResultsAPR,
    GetPrincipalCommentsAPR,
    GetReportsAPR,
    GetResultTypeAPR,
    GetResumptionDateAPR,
    GetRoleAPR,
    GetSchoolAPR,
    GetSchoolPopulationAPR,
    GetScoreGradingAPR,
    GetScoreGradingD,
    GetScoresAPR,
    GetScoreSettingsAPR,
    GetSheetSectionsAPR,
    GetSheetSettingsAPR,
    GetSkillsAPR,
    GetStaffAttendanceAPR,
    GetStudentByClassAPR,
    GetSubjectByClass2APR,
    GetSubjectByClassAPR,
    GetSubjectByTeacherAPR,
    GetSubmittedAssignmentAPR,
    GetMarkedAssignmentAPR,
    GetYearlyClassAverageAPR,
    GetLessonNoteByClassAPR,
    GetAnnouncementsAPR,
    PostAdmissionNoSettingsAPR,
    PostAdmissionNoSettingsD,
    PostPrincipalCommentAPR,
    PostPrincipalCommentD,
    ReleaseResultD,
    UpdatePrincipalCommentAPR,
    UpdateStudentAPR,
} from './api-types'
import Helpers from './helpers'

class APIServices extends Helpers {
    async login(body: SignInFormSchema) {
        const { data } = await axios.post(`${backendAPI}/login`, { ...body })

        // super.storeToken(data?.data?.token)

        return data
    }

    // async register(body) {
    //     const { data } = await axios.post(`${backendAPI}/register`, { ...body })

    //     // super.storeToken(data?.data?.token)

    //     return data
    // }

    async getDesignation(): Promise<GetDesignationAPR> {
        const { data } = await axios.get(`${backendAPI}/designation`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getAllCampuses(): Promise<GetAllCampusesAPR> {
        const { data } = await axios.get(`${backendAPI}/campus`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async addCampus(body) {
        const { data } = await axios.post(`${backendAPI}/campus`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async updateCampus({ id, ...body }) {
        const { data } = await axios.patch(`${backendAPI}/campus/${id}`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async deleteCampus(id) {
        const { data } = await axios.delete(`${backendAPI}/campus/${id}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async toggleCampusStatus({ id, status }) {
        const { data } = await axios.patch(
            `${backendAPI}/${
                status === 'disabled' ? 'disablecampus' : 'enablecampus'
            }/${id}`,
            {},
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getSchool(): Promise<GetSchoolAPR> {
        const { data } = await axios.get(`${backendAPI}/school`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getAcademicPeriod(): Promise<GetAcademicPeriodAPR> {
        const { data } = await axios.get(`${backendAPI}/getacademicperiod`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async postAcademicPeriod(body) {
        const { data } = await axios.post(
            `${backendAPI}/academicperiod`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getCurrentAcademicPeriod(): Promise<GetCurrentAcademicPeriodAPR> {
        const { data } = await axios.get(
            `${backendAPI}/current/academicperiod`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async postCurrentAcademicPeriod(body: any) {
        const { data } = await axios.post(
            `${backendAPI}/current/academicperiod`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getStudentByClass(
        className: string | OptionType | null | undefined,
    ): Promise<GetStudentByClassAPR> {
        const { data } = await axios.get(
            `${backendAPI}/studentbyclass/${className}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getSubjectByClass(
        className: string | OptionType | null | undefined,
    ): Promise<GetSubjectByClassAPR> {
        const { data } = await axios.get(`${backendAPI}/subject/${className}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })
        return data
    }

    async getMidTermResult(
        studentId: string | undefined | null,
        term: string | undefined | null,
        session: string | undefined | null,
    ): Promise<GetMidTermResultAPR> {
        const { data } = await axios.get(
            `${backendAPI}/midtermresult/${studentId}/${term}/${session}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }
    async getStaffMidTermResult(
        studentId: string | undefined | null,
        term: string | undefined | null,
        session: string | undefined | null,
    ): Promise<GetMidTermResultAPR> {
        const { data } = await axios.get(
            `${backendAPI}/staff/midtermresult/${studentId}/${term}/${session}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async addMidTermResult(body: ComputeMidTermResultD) {
        const { data } = await axios.post(`${backendAPI}/midTermResult`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async addEndOfTermResult(body: ComputeEndOfTermResultD) {
        const { data } = await axios.post(`${backendAPI}/endTermResult`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getEndOfTermResults(
        student_id: string | undefined | null,
        term: string | undefined | null,
        session: string | undefined | null,
    ): Promise<GetEndOfTermResultsAPR> {
        const { data } = await axios.get(
            `${backendAPI}/endtermresult/${student_id}/${term}/${session}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getCummulativeScores({
        student_id,
        term,
        period,
        session,
    }): Promise<GetCummulativeScoreAPR> {
        const { data } = await axios.get(
            `${backendAPI}/cumulativescore/${student_id}/${period}/${term}/${session}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getYearlyClassAverage({
        student_id,
        class_name,
        session,
    }): Promise<GetYearlyClassAverageAPR> {
        const { data } = await axios.get(
            `${backendAPI}/end-term-class-average/${student_id}/${class_name}/${session}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getStaffEndOfTermResults(
        student_id: string | undefined | null,
        term: string | undefined | null,
        session: string | undefined | null,
    ): Promise<GetEndOfTermResultsAPR> {
        const { data } = await axios.get(
            `${backendAPI}/staff/endtermresult/${student_id}/${term}/${session}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async releaseResult(body: ReleaseResultD) {
        const { data } = await axios.patch(
            `${backendAPI}/release/result`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )
        return data
    }

    async withholdResult(body: ReleaseResultD) {
        const { data } = await axios.patch(
            `${backendAPI}/withhold/result`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )
        return data
    }

    async getActivities(): Promise<GetActivitiesAPR> {
        const { data } = await axios.get(`${backendAPI}/extra-curricular`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getResultType(): Promise<GetResultTypeAPR> {
        const { data } = await axios.get(`${backendAPI}/maximumscores`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    ///////GRADING/////////////////////////
    async getScoreGrading(): Promise<GetScoreGradingAPR> {
        const { data } = await axios.get(`${backendAPI}/grading`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }
    async postGrading(body: GetScoreGradingD) {
        const { data } = await axios.post(`${backendAPI}/grading`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async deleteGrading(id: string) {
        const { data } = await axios.delete(`${backendAPI}/grading/${id}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async updateGrading({ id, ...body }) {
        const { data } = await axios.patch(
            `${backendAPI}/grading/${id}`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    //////// GRADE POINT /////
    async getGradePoints(): Promise<GetGradePointsAPR> {
        const { data } = await axios.get(`${backendAPI}/gpa`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async postGradePoint(body: any) {
        const { data } = await axios.post(`${backendAPI}/gpa`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async updateGradePoint({ id, body }) {
        const { data } = await axios.patch(`${backendAPI}/gpa/${id}`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }
    async deleteGradePoint(id: string) {
        const { data } = await axios.delete(`${backendAPI}/gpa/${id}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    ////////// EXTRA-CURRICULARS ////////////
    async getExtraCurricular(): Promise<GetExtraCurricularAPR> {
        const { data } = await axios.get(`${backendAPI}/extra-curricular`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getPreExtraCurricular(): Promise<GetExtraCurricularAPR> {
        const { data } = await axios.get(`${backendAPI}/preschoolcurricular`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getPreSchools(): Promise<GetPreSchoolsAPR> {
        const { data } = await axios.get(`${backendAPI}/preschool`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async postPreSchool(body) {
        const { data } = await axios.post(`${backendAPI}/preschool`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getPreSchool(id: string) {
        const { data } = await axios.get(`${backendAPI}/preschool/${id}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async editPreSchool({ id, ...body }: { id?: string; body: any }) {
        const { data } = await axios.patch(
            `${backendAPI}/preschool/${id}`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async deletePreSchool(id: string) {
        const { data } = await axios.delete(`${backendAPI}/preschool/${id}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async deleteExtraCurricular(id: string) {
        const { data } = await axios.delete(
            `${backendAPI}/delete-extra-curricular/${id}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async deletePreExtraCurricular(id: string) {
        const { data } = await axios.delete(
            `${backendAPI}/delete-preschoolcurricular/${id}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async addExtraCurricular(body: any) {
        const { data } = await axios.post(
            `${backendAPI}/extra-curricular`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }
    async addPreExtraCurricular(body: any) {
        const { data } = await axios.post(
            `${backendAPI}/preschoolcurricular`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    //////SKILLS
    async postSkill(body: any) {
        const { data } = await axios.post(`${backendAPI}/skills`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getSkills(): Promise<GetSkillsAPR> {
        const { data } = await axios.get(`${backendAPI}/skills`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getSkill(id: string) {
        const { data } = await axios.get(`${backendAPI}/skills/${id}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async deleteSkill(id: string) {
        const { data } = await axios.delete(`${backendAPI}/skills/${id}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async editSkill({ id, ...body }) {
        const { data } = await axios.patch(`${backendAPI}/skills/${id}`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    ///////// REPORTS ///////////////
    async postReport(body: any) {
        const { data } = await axios.post(`${backendAPI}/reports`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getReports(): Promise<GetReportsAPR> {
        const { data } = await axios.get(`${backendAPI}/reports`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getReport(id: string) {
        const { data } = await axios.get(`${backendAPI}/reports/${id}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async deleteReport(id: string) {
        const { data } = await axios.delete(`${backendAPI}/reports/${id}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async editReport({ id, ...body }) {
        const { data } = await axios.patch(
            `${backendAPI}/reports/${id}`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    //////CLASSES ///////
    async getAllClasses(): Promise<GetAllClassesAPR> {
        const { data } = await axios.get(`${backendAPI}/class`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async addClass(body) {
        const { data } = await axios.post(`${backendAPI}/class`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async updateClass({ id, ...body }) {
        const { data } = await axios.patch(`${backendAPI}/class/${id}`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async deleteClass(id: string) {
        const { data } = await axios.delete(`${backendAPI}/class/${id}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async assignSubjectsToClass(body) {
        const { data } = await axios.post(
            `${backendAPI}/subjects-to-class`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getSubjectByClass2(
        classID: string | OptionType | null | undefined,
    ): Promise<GetSubjectByClass2APR> {
        const { data } = await axios.get(`${backendAPI}/subjectby/${classID}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    ////// BROADSHEET /////
    async getBroadSheet(
        class_name: string,
        term: string,
        session: string,
    ): Promise<GetBroadSheetAPR> {
        const { data } = await axios.get(
            `${backendAPI}/broadsheet/${class_name}/${term}/${session}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    //// GET PRESCHOOL SUBJECTS BY CLASS///
    async getPreSchoolSubjectsByClass(
        period: string,
        term: string,
        session: string,
        className: string,
    ): Promise<GetPreSchoolSubjectsByClassAPR> {
        const { data } = await axios.get(
            `${backendAPI}/preschoolsubjects/${period}/${term}/${session}/${className}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    // GET ALL PRESCHOOL SUBJECTS
    async getPreSchoolSubjects(period: string, term: string, session: string) {
        const { data } = await axios.get(
            `${backendAPI}/preschoolsubject/${period}/${term}/${session}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async postPreSchoolSubject(body: any) {
        const { data } = await axios.post(
            `${backendAPI}/preschoolsubject`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async editPreSchoolSubject({ id, ...body }) {
        const { data } = await axios.patch(
            `${backendAPI}/preschoolsubject/${id}`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )
        return data
    }

    async deletePreSchoolSubjects(id) {
        const { data } = await axios.delete(
            `${backendAPI}/preschoolsubject/${id}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async postSubjectsByPreSchool(body) {
        const { data } = await axios.post(
            `${backendAPI}/preschoolsubjectclass`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )
        return data
    }

    ///// GET PRE SCHOOL COMPILED RESULTS ///
    async getPreSchoolCompiledResults(
        period: string,
        term: string,
        session: string,
    ): Promise<GetPreSchoolCompiledResultsAPR> {
        const { data } = await axios.get(
            `${backendAPI}/computedresult/${period}/${term}/${session}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    ///// GET PRESCHOOL RESULT //////
    async getPreSchoolResults(
        studentId: string,
        period: string,
        term: string,
        session: string,
    ): Promise<GetPresSchoolResultsAPR> {
        const { data } = await axios.get(
            `${backendAPI}/preschoolresult/${studentId}/${period}/${term}/${session}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    /////SCORE SETTINGS////
    async getScores(): Promise<GetScoresAPR> {
        const { data } = await axios.get(`${backendAPI}/v2/result/settings`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async postScoreSettings(body: any) {
        const { data } = await axios.post(
            `${backendAPI}/v2/result/settings/store`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getScoreSettings(
        sch_id: string,
        campus: string,
    ): Promise<GetScoreSettingsAPR> {
        const { data } = await axios.get(
            `${backendAPI}/v2/result/score/school-settings?sch_id=${sch_id}&campus=${campus}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getAnnouncements(sch_id: string): Promise<GetAnnouncementsAPR> {
        const { data } = await axios.get(
            `${backendAPI}/announcements?sch_id=${sch_id}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getFirstAssessment(
        studentId: string | undefined | null,
        term: string | undefined | null,
        session: string | undefined | null,
    ): Promise<GetMidTermResultAPR> {
        const { data } = await axios.get(
            `${backendAPI}/result/firstassesment/${studentId}/${term}/${session}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }
    async getSecondAssessment(
        studentId: string | undefined | null,
        term: string | undefined | null,
        session: string | undefined | null,
    ): Promise<GetMidTermResultAPR> {
        const { data } = await axios.get(
            `${backendAPI}/result/secondassesment/${studentId}/${term}/${session}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    ///////Get sheet settings //////
    async getSheetSections(): Promise<GetSheetSectionsAPR> {
        const { data } = await axios.get(
            `${backendAPI}/v2/result/settings/sheet-sections`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getSheetSettings(
        sch_id: string,
        campus: string,
        term: string,
        period: string,
    ): Promise<GetSheetSettingsAPR> {
        const { data } = await axios.get(
            `${backendAPI}/v2/result/sheet/school-settings?sch_id=${sch_id}&campus=${campus}&term=${term}&period=${period}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async postSheetSettings(body: any) {
        const { data } = await axios.post(
            `${backendAPI}/v2/result/settings/save-sheet-sections`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    //////// DYNAMIC RESULTS /////////

    async getDynamicResult(
        sch_id: string,
        campus: string,
        student_id: string,
        period: string,
        term: string,
        session: string,
        class_name: string,
        result_type: string,
        status?: string,
    ): Promise<GetDynamicResultAPR> {
        const { data } = await axios.get(
            `${backendAPI}/get-result?sch_id=${sch_id}&campus=${campus}&student_id=${student_id}&period=${period}&term=${term}&session=${session}&class=${class_name}&result_type=${result_type}&status=${status}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    //// RESUMPTION DATES //////
    async postResumptionDate(body: any) {
        const { data } = await axios.post(
            `${backendAPI}/closingresumption`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getResumptionDate(): Promise<GetResumptionDateAPR> {
        const { data } = await axios.get(`${backendAPI}/closingresumption`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async postPreSchoolResult(body: any) {
        const { data } = await axios.post(
            `${backendAPI}/preschoolresult`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getAllSubjects(): Promise<GetAllSubjectsAPR> {
        const { data } = await axios.get(`${backendAPI}/subjects`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async deleteSubject(id) {
        const { data } = await axios.delete(`${backendAPI}/subjects/${id}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async updateSubject({ id, ...body }) {
        const { data } = await axios.patch(
            `${backendAPI}/subjects/${id}`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async addSubject(body) {
        const { data } = await axios.post(`${backendAPI}/subjects`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    /////DOS////
    async addDirectorOfStudies(
        body: AddDirectorOfStudiesD,
    ): Promise<AddDirectorOfStudiesAPR> {
        const { data } = await axios.post(`${backendAPI}/add-dos`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getDirectorOfStudies(): Promise<GetDirectorOfStudiesAPR> {
        const { data } = await axios.get(`${backendAPI}/dos`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    /////STAFFS////
    async getAllStaffs(searchParams?: string): Promise<GetAllStaffsAPR> {
        const url = searchParams
            ? searchParams.startsWith('?')
                ? `${backendAPI}/staff${searchParams}`
                : `${backendAPI}/staff?search=${searchParams}`
            : `${backendAPI}/staff`
        const { data } = await axios.get(url, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })
        return data
    }

    async addStaff(body: any) {
        const { data } = await axios.post(`${backendAPI}/staff`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async updateStaff({ id, ...body }) {
        const { data } = await axios.patch(`${backendAPI}/staff/${id}`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async deleteStaff(id: string) {
        const { data } = await axios.delete(`${backendAPI}/staff/${id}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async disableStaff({ id }) {
        const { data } = await axios.patch(
            `${backendAPI}/disablestaff/${id}`,
            {},
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getStaff(id: string): Promise<GetStaffAPR> {
        const { data } = await axios.get<GetStaffAPR>(
            `${backendAPI}/staff/${id}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )
        return data
    }

    async enableStaff({ id }) {
        const { data } = await axios.patch(
            `${backendAPI}/enablestaff/${id}`,
            {},
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )
        return data
    }

    async getStaffAttendance(): Promise<GetStaffAttendanceAPR> {
        const { data } = await axios.get(`${backendAPI}/staffattendance`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })
        return data
    }

    async addStaffAttendance(
        body: AddStaffAttendanceD,
    ): Promise<AddStaffAttendanceAPR> {
        const { data } = await axios.post(
            `${backendAPI}/staffattendance`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )
        return data
    }

    // async enableStaff(id){

    // }

    async getRole(): Promise<GetRoleAPR> {
        const { data } = await axios.get(`${backendAPI}/role`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getAllDepartmentList(): Promise<GetAllDepartmentListAPR> {
        const { data } = await axios.get(`${backendAPI}/department`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async deleteDepartment(id) {
        const { data } = await axios.delete(`${backendAPI}/department/${id}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async createDepartment(body) {
        const { data } = await axios.post(`${backendAPI}/department`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async updateDepartment({ id, ...body }) {
        const { data } = await axios.patch(
            `${backendAPI}/department/${id}`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    /////STUDENTS ////

    async getAllStudents(searchParams?: string): Promise<GetAllStudentsAPR> {
        const url = searchParams
            ? searchParams.startsWith('?')
                ? `${backendAPI}/student${searchParams}`
                : `${backendAPI}/student?search=${encodeURIComponent(searchParams)}`
            : `${backendAPI}/student`
        const { data } = await axios.get(url, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async addStudent(body: any): Promise<AddStudentAPR> {
        const { data } = await axios.post(`${backendAPI}/student`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async updateStudent({ id, ...body }): Promise<UpdateStudentAPR> {
        const { data } = await axios.patch(
            `${backendAPI}/student/${id}`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async deleteStudent(id: string): Promise<DeleteStudentAPR> {
        const { data } = await axios.delete(`${backendAPI}/student/${id}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async enableStudentStatus({ student_id }: { student_id: string }) {
        const { data } = await axios.patch(
            `${backendAPI}/enablestudent/${student_id}`,
            {},
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async disableStudentStatus({ student_id }: { student_id: string }) {
        const { data } = await axios.patch(
            `${backendAPI}/disablestudent/${student_id}`,
            {},
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    ////ADMISSION NUMBER SETTINGS ////
    async getAdmissionNoSettings(
        sch_id: string,
    ): Promise<GetAdmissionNoSettingsAPR> {
        const { data } = await axios.get(
            `${backendAPI}/admission-number/settings/${sch_id}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async postAdmissionNoSettings(
        body: PostAdmissionNoSettingsD,
    ): Promise<PostAdmissionNoSettingsAPR> {
        const { data } = await axios.post(
            `${backendAPI}/admission-number/settings`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async updateProfile({ id, ...body }) {
        const { data } = await axios.patch(
            `${backendAPI}/profile/${id}`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )
        return data
    }

    async getSchoolPopulation(): Promise<GetSchoolPopulationAPR> {
        const { data } = await axios.get(`${backendAPI}/schoolpopulation`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getStudentPopulation() {
        const { data } = await axios.get(`${backendAPI}/studentpopulation`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getStudent(id: string): Promise<GetStudentAPR> {
        const { data } = await axios.get<GetStudentAPR>(
            `${backendAPI}/student/${id}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )
        return data
    }

    async getStaffPopulation() {
        const { data } = await axios.get(`${backendAPI}/staffpopulation`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getTeacherPopulation() {
        const { data } = await axios.get(`${backendAPI}/teacherpopulation`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getPrincipalComments(): Promise<GetPrincipalCommentsAPR> {
        const { data } = await axios.get(`${backendAPI}/principalcomment`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async postPrincipalComment(
        body: PostPrincipalCommentD,
    ): Promise<PostPrincipalCommentAPR> {
        const { data } = await axios.post(
            `${backendAPI}/principalcomment`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async updatePrincipalComment({
        id,
        ...body
    }: {
        id: string
    } & PostPrincipalCommentD): Promise<UpdatePrincipalCommentAPR> {
        const { data } = await axios.patch(
            `${backendAPI}/principalcomment/${id}`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async deletePrincipalComment(
        id: string,
    ): Promise<DeletePrincipalCommentAPR> {
        const { data } = await axios.delete(
            `${backendAPI}/principalcomment/${id}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getSubjectByTeacher(): Promise<GetSubjectByTeacherAPR> {
        const { data } = await axios.get(`${backendAPI}/teacher-subject`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    ////////// ASSIGNMENT //////
    async addObjectiveAssignment(body) {
        const { data } = await axios.post(
            `${backendAPI}/objective-assignment`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async editObjectiveAssignment(body) {
        const { data } = await axios.patch(
            `${backendAPI}/edit-obj-assignment`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getAssignment(
        period: string,
        term: string,
        session: string,
        question_type: string,
        week: string,
        subject_id: string,
    ): Promise<GetAssignmentAPR> {
        const { data } = await axios.get(
            // `${backendAPI}/assignment/${period}/${term}/${session}/${question_type}/${week}`,
            `${backendAPI}/assignment?period=${period}&term=${term}&session=${session}&type=${question_type}&week=${week}&subject_id=${subject_id}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async addTheoryAssignment(body) {
        const { data } = await axios.post(
            `${backendAPI}/theory-assignment`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    // async editTheoryAssignment({ id, body }) {
    async editTheoryAssignment(body) {
        const { data } = await axios.patch(
            // `${backendAPI}/edit-thoery-assignment/${id}`,
            `${backendAPI}/edit-thoery-assignment`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async deleteAssignment(id) {
        const { data } = await axios.delete(`${backendAPI}/assignment/${id}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async publishAssignment(body) {
        const { data } = await axios.patch(
            `${backendAPI}/publish/assignment`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async submitObjectiveAssignment(body) {
        const { data } = await axios.post(
            `${backendAPI}/objective-assignment-answer`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async submitTheoryAssignment(body) {
        const { data } = await axios.post(
            `${backendAPI}/theory-assignment-answer`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getSubmittedAssignment(
        period: string,
        term: string,
        session: string,
        question_type: string,
        week: string,
    ): Promise<GetSubmittedAssignmentAPR> {
        const { data } = await axios.get(
            `${backendAPI}/assignment-answer/${period}/${term}/${session}/${question_type}/${week}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getMarkedAssignment(period, term, session, question_type, week) {
        const { data } = await axios.get(
            `${backendAPI}/marked-assignment/${period}/${term}/${session}/${question_type}/${week}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getMarkedAssignmentByStudentId(
        student_id: string,
        period: string,
        term: string,
        session: string,
        question_type: string,
        week: string,
    ): Promise<GetMarkedAssignmentAPR> {
        const { data } = await axios.get(
            `${backendAPI}/marked-assignments/${student_id}/${period}/${term}/${session}/${question_type}/${week}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async submitAssignmentResult(body) {
        const { data } = await axios.post(
            `${backendAPI}/assignment-result`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async submitMarkedObjectiveAssignment(body) {
        const { data } = await axios.post(
            `${backendAPI}/objective-assignment-mark`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }
    async submitMarkedTheoryAssignment(body) {
        const { data } = await axios.post(
            `${backendAPI}/theory-assignment-mark`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async editMarkedTheoryAssignment(body) {
        const { data } = await axios.patch(
            `${backendAPI}/update/theory/assignment/mark`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getAssignmentResult(period, term, session, question_type, week) {
        const { data } = await axios.get(
            `${backendAPI}/get-assignment-result/${period}/${term}/${session}/${question_type}/${week}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getAssignmentResultByStudentId(
        student_id,
        period,
        term,
        session,
        question_type,
        week,
    ) {
        const { data } = await axios.get(
            `${backendAPI}/get-student-result/${student_id}/${period}/${term}/${session}/${question_type}/${week}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    /////ACCOUNT ///////
    async getBankList(): Promise<GetBankListAPR> {
        const { data } = await axios.get(`${backendAPI}/bank`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })
        return data
    }

    async postBank({ body }) {
        const { data } = await axios.post(`${backendAPI}/bank`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })
        return data
    }

    async deleteBank(id) {
        const { data } = await axios.delete(`${backendAPI}/bank/${id}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async updateBank({ id, ...body }) {
        const { data } = await axios.patch(`${backendAPI}/bank/${id}`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getAllExpectedIncome(): Promise<GetAllExpectedIncomeAPR> {
        const { data } = await axios.get(`${backendAPI}/expectedincome`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getAllReceivedIncome(): Promise<GetAllExpectedIncomeAPR> {
        const { data } = await axios.get(`${backendAPI}/receivedincome`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getAllAccountBalances(): Promise<GetAllExpectedIncomeAPR> {
        const { data } = await axios.get(`${backendAPI}/accountbalance`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getAllDiscounts(): Promise<GetAllExpectedIncomeAPR> {
        const { data } = await axios.get(`${backendAPI}/discount`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getAllExpenses(): Promise<GetAllExpectedIncomeAPR> {
        const { data } = await axios.get(`${backendAPI}/totalexpense`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getAllOutstanding() {
        const { data } = await axios.get(`${backendAPI}/outstanding`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async postFee({ body }) {
        const { data } = await axios.post(`${backendAPI}/fee`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getFeeList(): Promise<GetFeeListAPR> {
        const { data } = await axios.get(`${backendAPI}/fee`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async deleteFee(id) {
        const { data } = await axios.delete(`${backendAPI}/fee/${id}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async updateFee({ id, ...body }) {
        const { data } = await axios.patch(`${backendAPI}/fee/${id}`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    ////INVOICE ////

    async postInvoice({ body }) {
        const { data } = await axios.post(`${backendAPI}/invoice`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async updateInvoice({ id, ...body }) {
        const { data } = await axios.patch(
            `${backendAPI}/invoice/${id}`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getInvoices(): Promise<GetInvoicesAPR> {
        const { data } = await axios.get(`${backendAPI}/invoice`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getPayment(): Promise<GetPaymentAPR> {
        const { data } = await axios.get(`${backendAPI}/payment`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getPaymentById(paymentId) {
        const { data } = await axios.get(`${backendAPI}/payment/${paymentId}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async postPayment({ body }) {
        const { data } = await axios.post(`${backendAPI}/payment`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async updatePayment({ id, ...body }) {
        const { data } = await axios.patch(
            `${backendAPI}/payment/${id}`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async promoteStudents({ ...body }) {
        const { data } = await axios.patch(
            `${backendAPI}/promote-students`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    ////// LESSON NOTE /////////

    async addLessonNote(body) {
        const { data } = await axios.post(
            `${backendAPI}/v2/lessonnote/add`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )
        return data
    }

    async getLessonNoteByClass(
        class_id: string | number,
        subject_id: string | number,
        week: string | number,
        term: string,
        session: string,
    ): Promise<GetLessonNoteByClassAPR> {
        const { data } = await axios.get(
            `${backendAPI}/v2/lessonnote/${class_id}/${subject_id}/${week}/${term}/${session}`,

            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async deleteLessonNote(id) {
        const { data } = await axios.delete(
            `${backendAPI}/v2/lessonnote/remove/${id}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async editLessonNote({ id, body }) {
        const { data } = await axios.patch(
            `${backendAPI}/v2/lessonnote/edit/${id}`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )
        return data
    }

    async approveLessonNote({ id }) {
        const { data } = await axios.patch(
            `${backendAPI}/v2/lessonnote/approve/${id}`,
            {},
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )
        return data
    }

    async unApproveLessonNote({ id }) {
        const { data } = await axios.patch(
            `${backendAPI}/v2/lessonnote/unapprove/${id}`,
            {},
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )
        return data
    }

    ////FLIP CLASS /////
    async addFlipClass(body) {
        const { data } = await axios.post(
            `${backendAPI}/v2/flipclass/add`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )
        return data
    }

    async getFlipClassByClass(class_id, subject_id, week, term, session) {
        const { data } = await axios.get(
            `${backendAPI}/v2/flipclass/${class_id}/${subject_id}/${week}/${term}/${session}`,

            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async deleteFlipClass(id) {
        const { data } = await axios.delete(
            `${backendAPI}/v2/flipclass/remove/${id}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async editLFlipClass({ id, body }) {
        const { data } = await axios.patch(
            `${backendAPI}/v2/flipclass/edit/${id}`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )
        return data
    }

    async approveLFlipClass({ id }) {
        const { data } = await axios.patch(
            `${backendAPI}/v2/flipclass/approve/${id}`,
            {},
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )
        return data
    }

    async unApproveLFlipClass({ id }) {
        const { data } = await axios.patch(
            `${backendAPI}/v2/flipclass/unapprove/${id}`,
            {},
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )
        return data
    }
}

export default APIServices
