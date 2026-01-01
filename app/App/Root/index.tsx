import { StyleSheet, Text, View, TextInput, TouchableWithoutFeedback, Keyboard, Pressable, ScrollView } from "react-native";
import { useDispatch } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import { Table, TableWrapper, Row, Cell } from "react-native-reanimated-table";
import { StatusBar } from "expo-status-bar";
import { router } from "expo-router";
import { Banner, AppLogo, RocketIcon, PlanetIcon, SearchRocketIcon, FilterIcon, SortIcon, ChevronCircleRight } from "../../../assets/vector";
import { Button as LaunchButton } from "../../../components/";
import { Colors, Fonts } from "../../../constants";
import { useState, useEffect, useRef, Key } from "react";
import { Launch } from "../../../types/launchesPast";
import { deepGet } from "../../../utilities/object";
import { usePaginatedLaunchesPast } from "../../../hooks/usePaginatedLaunchesPast";
import { useIsTablet } from "../../../hooks/useIsTablet";
import { useOrientation } from "../../../hooks/useOrientation";
import { LaunchFind } from "../../../types/launchesPast";
import { setSelectedLaunch } from "../../../store/launchSlice";

const testLaunches: Launch[] = [
  { mission_name: "Mission 1", rocket: { rocket_name: "Rocket 1", rocket_type: "Falcon 1" }, launch_year: "2006" },
  { mission_name: "Mission 2", rocket: { rocket_name: "Rocket 2", rocket_type: "Falcon 2" }, launch_year: "2007" },
  { mission_name: "Mission 3", rocket: { rocket_name: "Rocket 3", rocket_type: "Falcon 3" }, launch_year: "2008" },
  { mission_name: "Mission 4", rocket: { rocket_name: "Rocket 4", rocket_type: "Falcon 4" }, launch_year: "2009" },
  { mission_name: "Mission 5", rocket: { rocket_name: "Rocket 5", rocket_type: "Falcon 5" }, launch_year: "2010" },
];

export default function Root() {
  const dispatch = useDispatch();
  const missionsListRef = useRef<ScrollView>(null);
//  const searchRef = useRef<TextInput>(null);

  const FILTER_FIELDS = ["mission_name", "rocket_name", "rocket_type", "launch_year"];
  const LAUNCHES_PER_PAGE = 3;

  const [selectedFilterField, setSelectedFilterField] = useState<string>("mission_name");
  const [filterIsOpen, setFilterIsOpen] = useState<boolean>(false);
  const [searchPhrase, setSearchPhrase] = useState<string>("");
  const [sortField, setSortField] = useState<string>("launch_year");
  const [order, setOrder] = useState<"ASC" | "DESC">("ASC");
  const [offset, setOffset] = useState<number>(0);
  const isTablet = useIsTablet();
  const orientation = useOrientation();

  const buildQuery = () => {
    return {
//        find: { "mission_name": "FalconSat" } as unknown as LaunchFind,
        limit: 10,
//      order: order,
//      sort: sort,
    };
  }

  const {data: launchesData, loading: loadingLaunches, error, fetchMore} = usePaginatedLaunchesPast(buildQuery());
  const [displayedLaunches, setDisplayedLaunches] = useState<Launch[]>([]);

  useEffect(() => {
    if(!launchesData?.launchesPast) return;
    setDisplayedLaunches(sortLaunches(launchesData.launchesPast, sortField, order).slice(0, offset * LAUNCHES_PER_PAGE + LAUNCHES_PER_PAGE));
  }, [offset]);

  useEffect(() => {
    if(!loadingLaunches && launchesData && !error) {
      setDisplayedLaunches(sortLaunches(launchesData.launchesPast, sortField, order).slice(0, offset * LAUNCHES_PER_PAGE + LAUNCHES_PER_PAGE));
    }
  }, [loadingLaunches, launchesData, error]);

  const sortPressed = (field: string) => {
    const newOrder = sortField === field ? (order === "ASC" ? "DESC" : "ASC") : "ASC";
    setOrder(newOrder);
    setSortField(field);
    setDisplayedLaunches(sortLaunches(displayedLaunches, field, newOrder));
  };

  const sortLaunches = (arr: Launch[], field: string, order: "ASC" | "DESC") => {
    return arr.slice().sort((a: Launch, b: Launch) => {
      const aValue = ["rocket_name", "rocket_type"].includes(field) ? deepGet(a, `rocket.${field}`) : deepGet(a, field);
      const bValue = ["rocket_name", "rocket_type"].includes(field) ? deepGet(b, `rocket.${field}`) : deepGet(b, field);
      if (aValue < bValue) return order === "ASC" ? -1 : 1;
      if (aValue > bValue) return order === "ASC" ? 1 : -1;
      return 0;
    }
  )};

  const search = () => {
    setSearchPhrase("");
    setDisplayedLaunches(launchesData?.launchesPast.filter((launch) => {
      return launch.mission_name.toLowerCase().includes(searchPhrase.toLowerCase());
    }) || []);
    setOffset(0);
  };

  const loadMore = () => {
    setOffset(offset + 1);
  };

  const filterItemSelected = (field: string) => {
    setSelectedFilterField(field);
    setFilterIsOpen(false);
  }

  const capitalize = (value: string) => {
    return value.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  }

  const FilterList: React.FC = () => {
    return (
      <View style={styles.filterContainer}>
        <View style={styles.filterList}>
          {FILTER_FIELDS.filter((field) => field !== selectedFilterField).map((field: string, index: number) => (
            <Pressable
              key={index}
              onPress={() => { filterItemSelected(field) }}
            >
              <View style={styles.filterItem}>
                <Text style={styles.filterItemText}>{field.split("_").map(word => capitalize(word)).join(" ")}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </View>
    );
  };

  const MissionsList: React.FC = () => {
    const selectLaunch = (item: Launch) => {
      dispatch(setSelectedLaunch(item));
      router.push("/App/Ticket");
    };

    const renderListItem = ( item: Launch, pressed: boolean, field: string, index: Key | null | undefined ) => (
      <>
        <View style={[
          styles.missionButton,
          {
            backgroundColor: pressed ? Colors.primary : Colors.offWhite,
            width: isTablet ? "100%" : "75%",
            justifyContent: isTablet ? "flex-start" : "center",
            padding: isTablet ? 15 : 0
          },
        ]}>
          <Text style={[
            styles.missionText,
            {
              color: pressed ? Colors.offWhite : Colors.listItemText
            },
          ]}>
            {capitalize(["rocket_name", "rocket_type"].includes(field) ? deepGet(item, `rocket.${field}`) : deepGet(item, field))}
          </Text>
        </View>

        { pressed ?
          <ChevronCircleRight style={styles.missionItemDetailIcon} />
          : null
        }
      </>
    );

    const tableBody = () => {
      return <ScrollView
        ref={missionsListRef}
        horizontal={false}
        style={{}}
        contentContainerStyle={{paddingTop: 10}}
        showsVerticalScrollIndicator={false}
        /*onContentSizeChange={() => missionsListRef.current?.scrollToEnd({ animated: true })}*/
      >
        {displayedLaunches.map((launch: Launch, index: Key | null | undefined) => (
          <TableWrapper key={index}>
            {
              !isTablet ?
                  <Pressable
                    key={index}
                    onPress={() => selectLaunch(launch)}
                    style={({ pressed }) => [
                      styles.missionListItem,
                    ]}
                  >
                    {({ pressed }) => (
                      <Cell key={0} data={renderListItem(launch, pressed, selectedFilterField, 0)} style={{height: 72, display: "flex", alignItems: "center", width: "100%"}}/>
                    )}
                  </Pressable>
                :
                  <Pressable
                    key={index}
                    onPress={() => selectLaunch(launch)}
                    style={({ pressed }) => [
                      { marginBottom: 0 },
                    ]}
                  >
                    {({ pressed }) => (
                      <Row flexArr={[4,3,2,2]} data={
                        FILTER_FIELDS.map((field, cellIndex: Key | null | undefined) => (
                          <Cell key={cellIndex} data={renderListItem(launch, pressed, field, cellIndex)} borderStyle={{ borderWidth: 4, borderColor: Colors.background }}/>
                        ))}>
                      </Row>
                          )
                    }
                  </Pressable>
            }
          </TableWrapper>
        ))}
      </ScrollView>
    };

    const tableHeadings = () => {
      if(!isTablet) {
        return [
          <View style={styles.controlBar}>
            <View style={styles.missionHeader}>
              <Pressable
                hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
                onPress={() => setFilterIsOpen(!filterIsOpen)}
              >
                <FilterIcon style={{transform: [{scale: 0.65}]}} />
              </Pressable>

              <Pressable
                hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
                onPress={() => sortPressed(selectedFilterField)}
              >
                <Text style={styles.controlBarText}>{selectedFilterField.split("_").map((word) => capitalize(word)).join(" ")}</Text>
              </Pressable>

              <Pressable
                hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
                onPress={() => sortPressed(selectedFilterField)}
              >
                <SortIcon style={{transform: order === "ASC" ? [{ rotate: "180deg" }] : [{ rotate: "0deg" }]}} />
              </Pressable>
            </View>

            <View style={[styles.controlBarBorder, { height: sortField === selectedFilterField ? 4 : 1 }]} />
          </View>
        ];
      }

      return FILTER_FIELDS.map((field, index : Key | null | undefined) => (
          <View style={styles.controlBar} key={index}>
            <View style={styles.missionHeader}>
              <Pressable
                hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
                onPress={() => sortPressed(field)}
              >
                <Text style={styles.controlBarText}>{field.split("_").map((word) => capitalize(word)).join(" ")}</Text>
              </Pressable>

              { sortField === field &&
                <Pressable
                  hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
                  onPress={() => sortPressed(field)}
                >
                  <SortIcon style={{transform: order === "ASC" ? [{ rotate: "180deg" }] : [{ rotate: "0deg" }]}} />
                </Pressable>
              }
            </View>

            <View style={[styles.controlBarBorder, { marginTop: sortField == field ? 0 : 1, height: sortField === field ? 4 : 1 }]} />
          </View>
      ));
    };

    if(!launchesData || launchesData.launchesPast.length === 0) {
      return(
        <Text>No flights found.</Text>
      );
    }

    return (
      <View style={styles.missionsListContainer}>
        <Table style={{flex: 1}}>
          <Row data={tableHeadings()} flexArr={isTablet ? [4,3,2,2] : [1, 1, 1, 1]} style={{ height: 40 }} />
          {tableBody()}
        </Table>

        {filterIsOpen && (
          <>
            <Pressable // detect outside press
              style={[StyleSheet.absoluteFill]}
              onPress={() => setFilterIsOpen(false)}
            >
              <View style={{ flex: 1, backgroundColor: "rgba(0, 0, 0, 0.0)" }} />
            </Pressable>
            <FilterList />
          </>
        )}

        <View style={[styles.missionsFooter, { width: isTablet ? "40%" : "100%" }]}>
          <Text style={styles.missionCount}>
            {displayedLaunches.length} of {launchesData?.launchesPast.length}
          </Text>
          {offset * LAUNCHES_PER_PAGE + LAUNCHES_PER_PAGE < launchesData?.launchesPast.length
            ?
              <LaunchButton style={[styles.launchButton, styles.loadMoreButton]} white={true} text="Load More" onPress={loadMore} />
            : null}
        </View>
      </View>
    );
  };

  if (isTablet === null) {
    return null;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar hidden={true} />
      <View style={styles.heading}>
        <PlanetIcon />
        <AppLogo style={styles.logo} />
        <RocketIcon style={styles.rocket} />
      </View>
      <View style={styles.content}>
        <Banner style={styles.banner} />

        <View style={styles.searchBar}>
          <View style={styles.searchInputContainer}>
            <SearchRocketIcon style={styles.searchRocketIcon} />
            <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()} accessible={false}>
              <View style={{flex: 1}}>
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search for flights"
                  value={searchPhrase}
                  placeholderTextColor={Colors.background}
                  onChangeText={(text) => { setSearchPhrase(text); }}
                />
              </View>
            </TouchableWithoutFeedback>
          </View>
          <LaunchButton style={styles.launchButton} white={true} text="Search" onPress={search} />
        </View>

        {loadingLaunches ? (
          <View style={styles.missionsListContainer}>
            <Text>Loading flights...</Text>
          </View>
        ) : (
          <MissionsList />
        )}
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
    alignItems: "center",
    padding: 20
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
  banner: {
    marginTop: 0 
  },
  rocket: {
    zIndex: 100,
    position: "absolute",
    right: 10,
    top: 10
  },
  logo: {
    marginLeft: 20
  },
  searchBar: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    margin: 20,
    marginBottom: 0
  },
  searchInputContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    paddingEnd: 16,
    paddingStart: 16,
    borderRadius: 999,
    height: 30,
    flex: 2,
    marginRight: 10,
    backgroundColor: Colors.secondary,
  },
  searchInput: {
    backgroundColor: Colors.secondary,
    color: Colors.background,
    fontSize: 16,
    fontFamily: Fonts.normal
  },
  searchRocketIcon: {
    marginRight: 8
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
});