import { ApolloClient, InMemoryCache, HttpLink, ApolloLink } from "@apollo/client";

const countriesLink = new HttpLink({
  uri: "https://countries.trevorblades.com",
});

const rickLink = new HttpLink({
  uri: "https://rickandmortyapi.com/graphql",
});

const link = ApolloLink.split(
  (op) => op.getContext().api === "rick",
  rickLink,
  countriesLink
);

export const apolloClient = new ApolloClient({
  link,
  cache: new InMemoryCache(),
});
