import { useQuery } from "@apollo/client";
import { GET_ITEMS } from "../queries/launchesPast";
import type { GetLaunchesPast, GetLaunchesPastVariables } from "../types/launchesPast";

export function usePaginatedLaunchesPast(variables: GetLaunchesPastVariables) {
  return useQuery<GetLaunchesPast, GetLaunchesPastVariables>(GET_ITEMS, {
    variables: {
      ...variables,
      find: variables.find,
    },
  });
}