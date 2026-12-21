import { ApiError } from '@services/apiClient';
import { useAuthStore } from '@features/auth/stores/authStore';
import { QueueFullError } from '@features/sync/services/createSyncService';
import { syncService } from '@features/sync/services/syncService';
import { useSyncStore } from '@features/sync/stores/syncStore';
import type { NewQueuedOp, SubmitResult } from '@features/sync/types';

/** Ghi dữ liệu có hỗ trợ offline: gửi ngay nếu có mạng, mất mạng thì lưu trên máy chờ đồng bộ. */
export async function queuedWrite<T>(op: Omit<NewQueuedOp, 'accountId'>, send: () => Promise<T>): Promise<SubmitResult<T>> {
  const accountId = useAuthStore.getState().currentUser?.accountId;
  if (!accountId) return { status: 'SENT', result: await send() };
  try {
    const result = await syncService.submit({ ...op, accountId }, send);
    if (result.status === 'QUEUED') await useSyncStore.getState().load();
    return result;
  } catch (e) {
    if (e instanceof QueueFullError) throw new ApiError('QUEUE_FULL', 507); // quá nhiều thao tác chờ trên máy
    throw e;
  }
}
