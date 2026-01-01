export interface Launch {
  launch_year: string;
  mission_name: string;
  rocket: LaunchRocket;
}

export interface LaunchRocket {
  rocket_name: string;
  rocket_type: string;
}

export interface LaunchFind {
  mission_name?: string;
}

export interface GetLaunchesPast {
  launchesPast: Launch[];
}

export interface OrderDirection {
  order: "ASC" | "DESC";
}

export interface GetLaunchesPastVariables {
  find?: LaunchFind | null;
  limit?: number;
  offset?: number;
  order?: string | null;
  sort?: string;
}