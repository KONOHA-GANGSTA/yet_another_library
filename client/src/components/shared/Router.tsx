import { Box, Tab, Tabs } from "@mui/material";
import { useState, type SyntheticEvent } from "react";
import { Books, Readers } from "../../pages";

const pages = [<Books />, <Readers />];

export const Router = () => {
  const [activePage, setActivePage] = useState(0);

  const handleChange = (_: SyntheticEvent, newPage: number) =>
    setActivePage(newPage);

  return (
    <Box sx={{ width: "100%" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs value={activePage} onChange={handleChange}>
          <Tab label="Книги" />
          <Tab label="Читатели" />
        </Tabs>
      </Box>
      {pages[activePage]}
    </Box>
  );
};
