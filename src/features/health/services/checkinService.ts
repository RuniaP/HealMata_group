import { zonedDateTimeToIso, todayDateString } from '@utils/dateTime';
import { healthService } from '@features/health/services/healthService';
import type { CreateHealthRecordRequest, HealthRecordDto } from '@features/health/types';
import type { CheckinDraft } from '@features/health/stores';
import { QUESTIONNAIRE_VERSION } from '@features/health/utils/healthMeta';

/** Lưu một lượt AI hỏi thăm. */
export function buildCheckinRequest(timeZone: string, draft: CheckinDraft): CreateHealthRecordRequest {
  return {
    kind: 'CHECKIN',
    metric: 'CHECKIN',
    value: '',
    unit: '',
    measured_at: zonedDateTimeToIso(todayDateString(), draft.time, timeZone),
    source: 'SELF_REPORT',
    client_entry_id: draft.entryId,
    questionnaire_version: QUESTIONNAIRE_VERSION,
    answers: draft.answers,
  };
}

export function saveCheckinEntry(profileId: string, timeZone: string, draft: CheckinDraft): Promise<HealthRecordDto> {
  return healthService.createRecord(profileId, buildCheckinRequest(timeZone, draft), draft.entryId);
}
