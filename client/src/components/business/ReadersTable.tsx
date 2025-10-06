import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import type { Reader } from "../../models";
import { ReadersTableRow } from "./ReadersTableRow";

const columnNames = ["Фамилия", "Имя", "Книги на руках", "Почта", "", ""];

type Props = {
  readers: Reader[];
};

export const ReadersTable = ({ readers }: Props) => {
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
          {readers.map((reader) => (
            <ReadersTableRow key={reader.id} {...reader} />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
