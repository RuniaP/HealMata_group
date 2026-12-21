import { GROUP_BACKEND } from '@features/auth/utils/demoConfig';
import { medicationService } from '@features/medication/services';
import { createReminderService } from '@features/reminders/services/createReminderService';
import { expoNotificationPort } from '@features/reminders/services/expoNotificationPort';
import { syncReminderToggle } from '@features/reminders/services/groupReminderApi';
import { reminderPreferenceStore } from '@features/reminders/services/reminderPreferenceService';

/** Dịch vụ nhắc thuốc dùng trong app: thông báo cục bộ qua expo-notifications, lịch thuốc từ medicationService (backend thật hoặc mock). */
export const reminderService = createReminderService({
  port: expoNotificationPort,
  prefs: reminderPreferenceStore,
  onToggle: GROUP_BACKEND ? syncReminderToggle : undefined,
  listSchedules: async (profileId) => (await medicationService.listSchedules(profileId)).items,
});
