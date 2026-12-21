import type { CheckinAnswers } from '@features/health/types';
import { activeQuestions, type CheckinQuestion } from '@features/health/utils/healthMeta';

/** Nguồn câu hỏi của lượt AI hỏi thăm. */
export type CheckinQuestionSource = {
  getQuestions: (answers: CheckinAnswers) => CheckinQuestion[];
};

export const staticQuestionSource: CheckinQuestionSource = { getQuestions: activeQuestions };
