// Uncomment the code below and write your tests
import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('axios');
jest.mock('lodash', () => ({
  throttle: jest.fn((fn) => fn),
}));

const mockedAxios = axios as jest.Mocked<typeof axios>;
interface MockAxiosInstance {
  get: jest.Mock;
}

describe('throttledGetDataFromApi', () => {
  const mockData = { id: 1, title: 'test data' };
  const relativePath = '/posts/1';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should create instance with provided base url', async () => {
    const mockGet = jest.fn().mockResolvedValue({ data: mockData });
    const mockInstance: MockAxiosInstance = { get: mockGet };

    mockedAxios.create.mockReturnValue(
      mockInstance as unknown as typeof mockedAxios,
    );

    await throttledGetDataFromApi(relativePath);

    expect(mockedAxios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    const mockGet = jest.fn().mockResolvedValue({ data: mockData });
    const mockInstance: MockAxiosInstance = { get: mockGet };

    mockedAxios.create.mockReturnValue(
      mockInstance as unknown as typeof mockedAxios,
    );

    await throttledGetDataFromApi(relativePath);

    expect(mockGet).toHaveBeenCalledWith(relativePath);
  });

  test('should return response data', async () => {
    const mockGet = jest.fn().mockResolvedValue({ data: mockData });
    const mockInstance: MockAxiosInstance = { get: mockGet };

    mockedAxios.create.mockReturnValue(
      mockInstance as unknown as typeof mockedAxios,
    );

    const result = await throttledGetDataFromApi(relativePath);

    expect(result).toEqual(mockData);
  });
});
