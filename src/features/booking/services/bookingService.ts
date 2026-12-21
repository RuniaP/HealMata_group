import { shouldMock } from '@features/auth/utils/demoConfig';
import { bookingApi } from '@features/booking/api/bookingApi';
import { bookingApiMock } from '@features/booking/api/bookingApiMock';

export const bookingService = shouldMock('booking') ? bookingApiMock : bookingApi;

/** Cổng thanh toán mô phỏng (prototype: "Cổng thanh toán được mô phỏng"). */
export const canSimulatePayment = () => shouldMock('booking');
