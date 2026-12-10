import EvaluationRepository from '../repositories/EvaluationRepository.js';
import UserSkillRepository from '../repositories/UserSkillRepository.js';
import ProjectRepository from '../repositories/ProjectRepository.js';

class HistoryService {
    async findHistory(userId) {
        return await EvaluationRepository.findHistory(userId);
    }

    async getSummary(userId) {
        const evaluations = await EvaluationRepository.findHistory(userId);

        const userSkills = await UserSkillRepository.findAllByUser(userId);

        const projects = await ProjectRepository.findAllByUser(userId);

        const skills = {};

        let totalScore = 0;

        for (const evaluation of evaluations) {
            const skillId = evaluation.skillId;

            if (!skills[skillId]) {
                skills[skillId] = {
                    skillId,
                    name: evaluation.skill.name,
                    scores: []
                };
            }

            skills[skillId].scores.push(evaluation.score);

            totalScore += evaluation.score;
        }

        const skillSummary = [];

        for (const skill of Object.values(skills)) {
            const scores = skill.scores;

            let sum = 0;

            for (const score of scores) {
                sum += score;
            }

            const average = Number((sum / scores.length).toFixed(2));

            const firstScore = scores[0];

            const lastScore = scores[scores.length - 1];

            skillSummary.push({
                skillId: skill.skillId,

                name: skill.name,

                totalEvaluations: scores.length,

                average,

                firstScore,

                lastScore,

                highestScore: Math.max(...scores),

                lowestScore: Math.min(...scores),

                evolution: lastScore - firstScore
            });
        }

        let overallAverage = 0;

        if (evaluations.length > 0) {
            overallAverage = Number((totalScore / evaluations.length).toFixed(2));
        }

        const completedProjects = projects.filter(project => project.status === 'COMPLETED').length;

        return {
            totalSkills: userSkills.length,

            totalProjects: projects.length,

            completedProjects,

            totalEvaluations: evaluations.length,

            overallAverage,

            skills: skillSummary
        };
    }
}

export default new HistoryService();
