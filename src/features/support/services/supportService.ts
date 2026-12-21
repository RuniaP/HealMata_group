import { shouldMock } from '@features/auth/utils/demoConfig';
import { supportApi } from '@features/support/api/supportApi';
import { supportApiMock } from '@features/support/api/supportApiMock';

export const supportService = shouldMock('support') ? supportApiMock : supportApi;
