import { useQuery } from "@tanstack/react-query";
import { fetchClient } from "./client";
import type { Book } from "../models";

type GetBooksResponse = {
  books: Book[];
  total: number;
  search_term: string;
};

export const useGetBooks = (title = "") => {
  return useQuery({
    queryKey: ["books", title],
    queryFn: async ({ queryKey }) => {
      const [, currentTitle] = queryKey;
      const response = await fetchClient("/books", "GET", {
        title: currentTitle,
      });
      return response as GetBooksResponse;
    },
  });
};
