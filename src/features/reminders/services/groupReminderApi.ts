// Flow 08 của back-end nhóm: cài đặt nhắc uống và thiết bị. Nhắc vẫn là thông báo cục bộ (local-first);
// server chỉ lưu lựa chọn bật/tắt và thiết bị, nên lỗi mạng ở đây không bao giờ chặn việc nhắc trên máy.
import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";
import { apiClient, createIdempotencyKey } from "@services/apiClient";
import { getApiLocale } from "@i18n/language";
import { tokenStorageService } from "@features/auth/services/tokenStorageService";
import { useAuthStore } from "@features/auth/stores/authStore";

type BePreference = {
  enabled: boolean;
  lead_time_minutes: number;
  snooze_minutes: number;
  quiet_hours_start: string | null;
  quiet_hours_end: string | null;
  channels: string[];
  version: number;
};

const DEVICE_KEY = "healmata.deviceId";
const auth = async () => ({
  requiresAuth: true,
  accessToken: await tokenStorageService.getAccessToken(),
});

async function deviceId(): Promise<string> {
  const saved = await SecureStore.getItemAsync(DEVICE_KEY).catch(() => null);
  if (saved) return saved;
  const id = `dev_${createIdempotencyKey()}`;
  await SecureStore.setItemAsync(DEVICE_KEY, id).catch(() => undefined);
  return id;
}

async function savePreference(profileId: string, enabled: boolean) {
  const path = `/profiles/${encodeURIComponent(profileId)}/reminder-preferences`;
  const cur = await apiClient.get<BePreference>(path, await auth());
  if (cur.enabled === enabled && cur.version > 0) return;
  await apiClient.put(
    path,
    {
      enabled,
      lead_time_minutes: cur.lead_time_minutes,
      snooze_minutes: cur.snooze_minutes,
      quiet_hours_start: cur.quiet_hours_start,
      quiet_hours_end: cur.quiet_hours_end,
      channels: cur.channels,
      expected_version: cur.version,
    },
    await auth(),
  );
}

async function saveDevice(enabled: boolean) {
  const path = `/devices/${encodeURIComponent(await deviceId())}`;
  if (!enabled) {
    await apiClient.delete(path, await auth());
    return;
  }
  await apiClient.put(
    path,
    {
      platform:
        Platform.OS === "ios"
          ? "IOS"
          : Platform.OS === "android"
            ? "ANDROID"
            : "WEB",
      locale: getApiLocale(),
      timezone:
        Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Ho_Chi_Minh",
      notifications_enabled: true,
    },
    await auth(),
  );
}

/** Đồng bộ lựa chọn bật/tắt nhắc của các hồ sơ và thiết bị này lên server; không ném lỗi. */
export async function syncReminderToggle(
  enabled: boolean,
  profileIds: string[],
): Promise<void> {
  const ids = profileIds.length
    ? profileIds
    : (useAuthStore.getState().currentUser?.profiles.map((p) => p.profileId) ??
      []);
  await Promise.all(
    [saveDevice(enabled), ...ids.map((id) => savePreference(id, enabled))].map(
      (p) => p.catch(() => undefined),
    ),
  );
}
