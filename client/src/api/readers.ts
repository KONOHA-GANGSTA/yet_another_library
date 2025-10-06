import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Reader } from "../models";
import { fetchClient } from "./client";

type GetReadersResponse = {
  readers: Reader[];
  total: number;
  last_name: string;
};

type Payload = {
  first_name: string;
  last_name: string;
  email: string;
};

export const useGetReaders = (last_name = "") => {
  return useQuery({
    queryKey: ["readers", last_name],
    queryFn: async ({ queryKey }) => {
      const [, currentKey] = queryKey;
      const response = await fetchClient("/readers", "GET", {
        last_name: currentKey,
      });
      return response as GetReadersResponse;
    },
  });
};

export const useCreateReader = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: Payload) => {
      const response = await fetchClient(
        "/readers",
        "POST",
        undefined,
        payload
      );
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["readers"] });
    },
  });
};

export const useDeleteReader = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: { id: number }) => {
      const response = await fetchClient("/readers", "DELETE", payload);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["readers"] });
    },
  });
};

export const useUpdateReader = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...payload }: { id: number } & Payload) => {
      const response = await fetchClient("/readers", "PUT", { id }, payload);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["readers"] });
    },
  });
};
