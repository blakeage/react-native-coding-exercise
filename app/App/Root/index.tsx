import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Banner, AppLogo, RocketIcon, PlanetIcon, SpaceClouds, StarsBackground } from "../../../assets/vector";
import { SearchBar, MissionsList } from "../../../components/";
import { Colors, Fonts } from "../../../constants";
import { useState } from "react";
import { Launch } from "../../../types/launchesPast";
import { useIsTablet } from "../../../hooks/useIsTablet";
import { useOrientation } from "../../../hooks/useOrientation";

const testLaunches: Launch[] = [
  { mission_name: "Mission 1", rocket: { rocket_name: "Rocket 1", rocket_type: "Falcon 1" }, launch_year: "2006" },
  { mission_name: "Mission 2", rocket: { rocket_name: "Rocket 2", rocket_type: "Falcon 2" }, launch_year: "2007" },
  { mission_name: "Mission 3", rocket: { rocket_name: "Rocket 3", rocket_type: "Falcon 3" }, launch_year: "2008" },
  { mission_name: "Mission 4", rocket: { rocket_name: "Rocket 4", rocket_type: "Falcon 4" }, launch_year: "2009" },
  { mission_name: "Mission 5", rocket: { rocket_name: "Rocket 5", rocket_type: "Falcon 5" }, launch_year: "2010" },
];

export default function Root() {
  const [searchPhrase, setSearchPhrase] = useState<string>("");
  const isTablet = useIsTablet();
  const orientation = useOrientation();

  const search = (phrase: string) => {
    setSearchPhrase(phrase);
  };

  if (isTablet === null) {
    return null;
  }

  if(isTablet && orientation === "LANDSCAPE") {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar hidden={true} />

        <View style={{ flex: 1, display: "flex", flexDirection: "row" }}>
          <View style={styles.sidebar}>
            <StarsBackground style={{ position: "absolute"}} />
            <SpaceClouds style={styles.spaceClouds} />
            <View style={{ padding: 20, position: "relative", flex: 1 }}>
              <PlanetIcon />
              <AppLogo style={{ marginLeft: 30, marginTop: 15 }} />
              <RocketIcon style={{ position: "absolute", bottom: 175, left: 110, transform: [{ scale: 3 }]}} />
            </View>
          </View>

          <View style={[styles.content, { alignItems: "flex-start", flex: 6 }]}>
            <View style={[styles.searchContainer, { height: 100, flexDirection: "row" }]}>
              <Banner />
              <SearchBar isTablet={isTablet} orientation={orientation} searchCallback={search} />
            </View>

            <MissionsList isTablet={isTablet} searchPhrase={searchPhrase} />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar hidden={true} />

      <View style={styles.heading}>
        <PlanetIcon />
        <AppLogo style={{marginLeft: 20}} />
        <RocketIcon style={styles.rocket} />
      </View>

      <View style={styles.content}>
        <View style={styles.searchContainer}>
          <Banner style={{ marginBottom: 20}} />
          <SearchBar isTablet={isTablet} orientation={orientation} searchCallback={search} />
        </View>

        <MissionsList isTablet={isTablet} searchPhrase={searchPhrase} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: {
    zIndex: 50,
    backgroundColor: Colors.background,
    flex: 1,
    display: "flex",
    flexDirection: "column",
    padding: 20
  },
  sidebar: {
    flex: 2,
    position: "relative",
    backgroundColor: Colors.secondary,
    display: "flex"
  },
  heading: {
    zIndex: 100,
    backgroundColor: Colors.secondary,
    display: "flex",
    alignItems: "flex-start",
    flexDirection: "row",
    justifyContent: "flex-start",
    paddingRight: 30,
    paddingLeft: 30,
    paddingTop: 20,
    paddingBottom: 20,
    position: "relative"
  },
  rocket: {
    zIndex: 100,
    position: "absolute",
    right: 10,
    top: 10
  },
  launchButton: {
    borderRadius: 999,
    flex: 1,
    height: 30,
    backgroundColor: Colors.primary,
  },
  controlBar: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },
  controlBarText: {
    fontSize: 16,
    textTransform: "uppercase",
    fontFamily: Fonts.accent,
    color: Colors.secondary
  },
  controlBarBorder: {
    borderRadius: 999,
    backgroundColor: Colors.secondary,
  },
  missionsListContainer: {
    marginTop: 20,
    position: "relative",
    flex: 1,
    width: "100%"
  },
  missionListItem: {
    height: 72,
    width: "100%",
    marginBottom: 14,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  missionHeader: {
    display: "flex",
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 4
  },
  missionButton: {
    height: 72,
    width: "75%",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.offWhite,
    borderRadius: 16,
  },
  missionItemDetailIcon: {
    position: "absolute",
    right: 0,
    top: 22,
  },
  missionText: {
    fontSize: 15,
    fontFamily: Fonts.normal
  },
  missionsFooter: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginTop: 20,
    height: 50
  },
  missionCount: {
    flex: 1,
    fontSize: 18,
    color: Colors.secondary,
    fontFamily: Fonts.accent
  },
  loadMoreButton: {
    paddingLeft: 0,
    paddingRight: 0,
  },
  filterContainer: {
    width: "100%",
    position: "absolute",
    top: 25,
  },
  filterList: {
    position: "absolute",
    display: "flex",
    top: 0,
    left: 0,
    flexDirection: "column",
    paddingTop: 24,
    paddingStart: 24,
    paddingEnd: 24,
    backgroundColor: Colors.secondary,
    borderBottomEndRadius: 12,
    borderBottomStartRadius: 12,
  },
  filterItem: {
    height: 72,
    width: "100%",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.offWhite,
    borderRadius: 16,
    marginBottom: 20
  },
  filterItemText: {
    fontSize: 16,
    textTransform: "uppercase",
    fontFamily: Fonts.accent,
    color: Colors.secondary
  },
  spaceClouds: {
    position: "absolute",
    transform: [{ scale: 1.1 }],
    bottom: 0,
    left: 0
  },
  searchContainer: {
    maxWidth: "100%",
    display: "flex",
    alignItems: "center",
    alignContent: "center", 
  }
});