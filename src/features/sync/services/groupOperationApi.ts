// Flow 09 của back-end nhóm (s38): tra cứu kết quả một thao tác theo Idempotency-Key trước khi gửi lại.
import { ApiError, apiClient } from '@services/apiClient';
import { tokenStorageService } from '@features/auth/services/tokenStorageService';
import type { QueuedOp } from '@features/sync/types';

export type OperationLookup = 'DONE' | 'NOT_FOUND';

/** Mã thao tác trên server chính là Idempotency-Key (op.id). Lỗi mạng hoặc 401 được ném lên cho hàng đợi xử lý. */
export async function lookupOperation(op: QueuedOp): Promise<OperationLookup> {
  try {
    const res = await apiClient.get<{ operation_status: string }>(`/operations/${encodeURIComponent(op.id)}`, {
      requiresAuth: true,
      accessToken: await tokenStorageService.getAccessToken(),
    });
    return res.operation_status === 'SUCCEEDED' ? 'DONE' : 'NOT_FOUND';
  } catch (e) {
    if (e instanceof ApiError && e.httpStatus === 404) return 'NOT_FOUND';
    throw e;
  }
}
