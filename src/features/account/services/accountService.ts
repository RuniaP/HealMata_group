import { shouldMock } from '@features/auth/utils/demoConfig';
import { accountApi } from '@features/account/api/accountApi';
import { accountApiMock } from '@features/account/api/accountApiMock';

export const accountService = shouldMock('account') ? accountApiMock : accountApi;
