import { jest } from '@jest/globals';

type ResponseLike = {
  json: jest.Mock;
  status: jest.Mock;
};

type RequestLike = {
  params: Record<string, string>;
};

export const createResponse = () => {
  const json = jest.fn();
  const status = jest.fn().mockReturnValue({ json });

  return {
    res: { json, status } as unknown as ResponseLike,
    json,
    status,
  };
};

export const createRequest = (params: Record<string, string> = {}) => {
  return { params } as unknown as RequestLike;
};
