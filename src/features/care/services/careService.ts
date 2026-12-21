import { shouldMock } from '@features/auth/utils/demoConfig';
import { careApi } from '@features/care/api/careApi';
import { careApiMock } from '@features/care/api/careApiMock';

export const careService = shouldMock('care') ? careApiMock : careApi;
