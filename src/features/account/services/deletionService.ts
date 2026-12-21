import { reminderService } from '@features/reminders/services/reminderService';
import { useAuthStore } from '@features/auth/stores/authStore';
import { reportService } from '@features/reports/services/reportService';
import { syncService } from '@features/sync/services/syncService';
import { useSyncStore } from '@features/sync/stores/syncStore';
import { useDeletionRequestStore } from '@features/account/stores/deletionRequestStore';
import { useExportStore } from '@features/account/stores/exportStore';
import type { DeletionRequestDto } from '@features/account/types';
import { accountService } from '@features/account/services/accountService';
import { GROUP_BACKEND } from '@features/auth/utils/demoConfig';
import { ApiError } from '@services/apiClient';

/** Gửi yêu cầu xóa tài khoản (prototype HM-SCR-21). */
export async function requestAccountDeletion(key: string): Promise<DeletionRequestDto> {
  if (GROUP_BACKEND) throw new ApiError('FEATURE_NOT_AVAILABLE', 501);
  const user = useAuthStore.getState().currentUser;
  const dto = await accountService.requestDeletion({ confirmation: 'XOA' }, key);
  await useDeletionRequestStore.getState().remember(dto);
  if (user) {
    await reminderService.disable(user.accountId).catch(() => undefined);
    await syncService.removeAll(user.accountId).catch(() => undefined);
    await reportService.removeAll(user.accountId).catch(() => undefined); // báo cáo đã lưu trên máy
  }
  useSyncStore.getState().reset();
  useExportStore.getState().clear();
  await useAuthStore.getState().logout();
  return dto;
}
