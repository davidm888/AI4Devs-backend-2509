import { Position } from '../../domain/models/Position';

export const getJobApplications = async (positionId: number) => {
    const position = await Position.findOne(positionId);
    if (!position) {
        throw new Error('Position not found');
    }

    const applications = await position.getApplications();

    return applications.map(app => {
        const interviews = app.interviews || [];
        const totalScore = interviews.reduce((acc: number, interview: any) => acc + (interview.score || 0), 0);
        const avgScore = interviews.length > 0 ? totalScore / interviews.length : 0;

        return {
            candidateName: `${app.candidate.firstName} ${app.candidate.lastName}`,
            currentInterviewStep: app.interviewStep?.name || 'Unknown',
            averageScore: parseFloat(avgScore.toFixed(2)),
            applicationId: app.id,
            candidateId: app.candidateId
        };
    });
};
