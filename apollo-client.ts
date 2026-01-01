import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
//  ApolloLink,
  concat,
} from "@apollo/client";
import Constants from "expo-constants";
import { onError } from "@apollo/client/link/error";

const httpLink = new HttpLink({
  uri: Constants.expoConfig?.extra?.API_URL,
});

/*
const authLink = new ApolloLink((operation, forward) => {
  const token = Constants.expoConfig?.extra?.API_TOKEN;

  operation.setContext({
    headers: {
      authorization: token ? `Bearer ${token}` : "",
    },
  });

  return forward(operation);
});
*/

const errorLink = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors) {
    graphQLErrors.forEach(({ message, locations, path }) =>
      console.error(
        `[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`
      )
    );
  }
  if (networkError) {
    console.error(`[Network error]: ${networkError}`);
  }
});

export const client = new ApolloClient({
  link: concat(errorLink, httpLink),
  cache: new InMemoryCache(),
});