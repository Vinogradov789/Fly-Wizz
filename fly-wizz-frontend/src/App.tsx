import {
  QueryClient,
  QueryClientProvider
} from "react-query";

import { Router } from "./Router";
import { Footer, Loader } from "comps";
import { StateControlProvider } from "store";

export const App = () => {
  const client = new QueryClient()

  return (
    <QueryClientProvider client={client}>
      <StateControlProvider>
        <Loader />
        <Router />
        <Footer />
      </StateControlProvider>
    </QueryClientProvider>
  );
};
