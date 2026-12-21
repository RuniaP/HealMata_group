import { useCallback } from 'react';
import { useFocusResource } from '@hooks/useFocusResource';
import { plusService } from '@features/plus/services/plusService';
import { toPlusErrorMessage } from '@features/plus/utils/plusErrors';

/** Quyền lợi Family Plus của tài khoản, tải lại mỗi khi vào màn (xác minh có thể đã xong). */
export function usePlusEntitlement() {
  const loader = useCallback(() => plusService.getEntitlement(), []);
  return useFocusResource(loader, { mapError: (e) => toPlusErrorMessage(e) });
}
