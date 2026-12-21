import { GROUP_BACKEND } from '../../auth/utils/demoConfig';
import { medicationService } from '../../medication/services';
import { createReminderService } from './createReminderService';
import { expoNotificationPort } from './expoNotificationPort';
import { syncReminderToggle } from './groupReminderApi';
import { reminderPreferenceStore } from './reminderPreferenceService';

/** Dịch vụ nhắc thuốc dùng trong app: thông báo cục bộ qua expo-notifications, lịch thuốc từ medicationService (backend thật hoặc mock). */
export const reminderService = createReminderService({
  port: expoNotificationPort,
  prefs: reminderPreferenceStore,
  onToggle: GROUP_BACKEND ? syncReminderToggle : undefined,
  listSchedules: async (profileId) => (await medicationService.listSchedules(profileId)).items,
});
