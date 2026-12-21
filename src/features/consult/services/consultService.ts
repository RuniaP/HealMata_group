import { shouldMock } from '@features/auth/utils/demoConfig';
import { consultApi } from '@features/consult/api/consultApi';
import { consultApiMock } from '@features/consult/api/consultApiMock';

export const consultService = shouldMock('consult') ? consultApiMock : consultApi;
