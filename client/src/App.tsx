import { Container } from "@mui/material";
import { Header, Router } from "./components/shared";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient({});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Header />
      <Container>
        <Router />
      </Container>
    </QueryClientProvider>
  );
}

export default App;
