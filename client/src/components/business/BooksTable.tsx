import {
  Autocomplete,
  Button,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import { useCreateLoan, useDeleteLoan, useGetReaders } from "../../api";
import type { Book } from "../../models";
import { useMemo } from "react";

const columnNames = ["Название", "Автор", "Статус", ""];

type Props = {
  books: Book[];
};

export const BooksTable = ({ books }: Props) => {
  const { data } = useGetReaders();

  const createLoansMutation = useCreateLoan();
  const deleteLoansMutation = useDeleteLoan();

  const readersOptions = useMemo(
    () =>
      data
        ? data.readers.map(({ id, full_name }) => ({
            id,
            label: full_name,
          }))
        : [],
    [data]
  );

  return (
    <TableContainer component={Paper}>
      <Table stickyHeader>
        <TableHead>
          <TableRow>
            {columnNames.map((name, index) => (
              <TableCell key={index} sx={{ fontWeight: "bold" }}>
                {name}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {books.map(({ id, title, author_full_name, current_holder }) => (
            <TableRow key={id}>
              <TableCell>{title}</TableCell>
              <TableCell>{author_full_name}</TableCell>
              {current_holder ? (
                <>
                  <TableCell>
                    На руках:
                    <Chip
                      label={current_holder.full_name}
                      color="error"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      onClick={() =>
                        deleteLoansMutation.mutate({
                          reader_id: current_holder.id,
                          book_id: id,
                        })
                      }
                    >
                      Вернуть
                    </Button>
                  </TableCell>
                </>
              ) : (
                <>
                  <TableCell>
                    <Chip label="Свободна" color="success" variant="outlined" />
                  </TableCell>
                  <TableCell>
                    <Autocomplete
                      options={readersOptions}
                      sx={{ width: 200 }}
                      renderInput={(params) => (
                        <TextField {...params} label="Сдать на руки" />
                      )}
                      onChange={(_, value) =>
                        value &&
                        createLoansMutation.mutate({
                          reader_id: value.id,
                          book_id: id,
                        })
                      }
                    />
                  </TableCell>
                </>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
