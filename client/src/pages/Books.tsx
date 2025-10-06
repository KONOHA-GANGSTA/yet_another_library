import { Container, Skeleton, TextField } from "@mui/material";
import { useGetBooks } from "../api";
import { useState } from "react";
import { BooksTable } from "../components/business";

export const Books = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { data, isLoading } = useGetBooks(searchTerm);

  return (
    <Container sx={{ p: 2, display: "flex", flexDirection: "column", gap: 2 }}>
      <TextField
        label="Название книги"
        placeholder="Введите название"
        sx={{ width: "50%" }}
        value={searchTerm}
        onChange={({ target }) => setSearchTerm(target.value)}
      />
      {isLoading ? <Skeleton /> : <BooksTable books={data?.books || []} />}
    </Container>
  );
};
