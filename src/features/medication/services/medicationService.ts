import { GROUP_BACKEND, shouldMock } from '@features/auth/utils/demoConfig';
import { medicationApi, medicationApiMock, scheduleApi, type MedicationApi } from '@features/medication/api';
import { groupDoseApi } from '@features/medication/api/groupDoseApi';

export const medicationService: MedicationApi = shouldMock('schedules')
  ? medicationApiMock
  : {
      ...(GROUP_BACKEND ? { ...medicationApi, ...groupDoseApi } : shouldMock('doses') ? medicationApiMock : medicationApi),
      ...scheduleApi,
    };
