import { Chip, IconButton, TableCell, TableRow } from "@mui/material";
import type { Reader } from "../../models";
import { Edit, PersonRemove } from "@mui/icons-material";
import { useState } from "react";
import { EditReaderModalForm } from "../../pages/Readers/EditReaderModalForm";
import { useDeleteReader, useUpdateReader } from "../../api";

export const ReadersTableRow = ({
  id,
  last_name,
  first_name,
  books_on_loan,
  email,
}: Reader) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const deleteReaderMutation = useDeleteReader();
  const updateReaderMutation = useUpdateReader();
  const handleSubmit = (
    values: Pick<Reader, "first_name" | "last_name" | "email">
  ) => updateReaderMutation.mutate({ id, ...values });
  return (
    <>
      <TableRow>
        <TableCell>{last_name}</TableCell>
        <TableCell>{first_name}</TableCell>
        <TableCell>
          {books_on_loan.map((book, index) => (
            <Chip key={index} sx={{ m: "0 4px" }} label={book} color="info" />
          ))}
        </TableCell>
        <TableCell>{email}</TableCell>
        <TableCell>
          <IconButton onClick={() => setIsModalOpen(true)}>
            <Edit />
          </IconButton>
        </TableCell>
        <TableCell>
          <IconButton onClick={() => deleteReaderMutation.mutate({ id })}>
            <PersonRemove color="error" />
          </IconButton>
        </TableCell>
      </TableRow>
      {isModalOpen && (
        <EditReaderModalForm
          onClose={() => setIsModalOpen(false)}
          initialValues={{ last_name, first_name, email }}
          onSumbit={handleSubmit}
        />
      )}
    </>
  );
};
