import { AppBar, Box, Toolbar, Typography } from "@mui/material";

export const Header = () => (
  <Box sx={{ flexGrow: 1 }}>
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Библиотека
        </Typography>
      </Toolbar>
    </AppBar>
  </Box>
);
