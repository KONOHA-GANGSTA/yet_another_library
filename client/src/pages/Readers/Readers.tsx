import { Box, Button, Container, Skeleton, TextField } from "@mui/material";
import { useState } from "react";
import { useGetReaders } from "../../api";
import { ReadersTable } from "../../components/business";
import { AddReaderModalFrom } from "./AddReaderModalForm";

export const Readers = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { data, isLoading } = useGetReaders(searchTerm);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Container
        sx={{ p: 2, display: "flex", flexDirection: "column", gap: 2 }}
      >
        <Box sx={{ display: "flex", gap: 2 }}>
          <Button
            variant="contained"
            sx={{ width: "300px" }}
            onClick={() => setIsModalOpen(true)}
          >
            Добавить читателя
          </Button>
          <TextField
            label="Фамилия читателя"
            placeholder="Введите фамилию"
            sx={{ width: "100%" }}
            value={searchTerm}
            onChange={({ target }) => setSearchTerm(target.value)}
          />
        </Box>

        {isLoading ? (
          <Skeleton />
        ) : (
          <ReadersTable readers={data?.readers || []} />
        )}
      </Container>
      {isModalOpen && (
        <AddReaderModalFrom onClose={() => setIsModalOpen(false)} />
      )}
    </>
  );
};
