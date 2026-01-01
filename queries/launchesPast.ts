import { gql } from "@apollo/client";

export const GET_ITEMS = gql`
  query LaunchesPastQuery(
    $find: LaunchFind
    $limit: Int
    $offset: Int
    $order: String
    $sort: String
  ) {
    launchesPast(find: $find, limit: $limit, offset: $offset, order: $order, sort: $sort) {
      mission_name
      launch_year
      rocket {
        rocket_name
        rocket_type
     }
    }
  }
`;