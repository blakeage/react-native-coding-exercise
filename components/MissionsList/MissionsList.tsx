import { StyleSheet, Text, View, Pressable, ScrollView } from "react-native";
import { useDispatch } from "react-redux";
import { router } from "expo-router";
import { useState, useEffect, useRef, Key, memo } from "react";
import { FilterIcon, SortIcon, ChevronCircleRight } from "../../assets/vector";
import { Table, TableWrapper, Row, Cell } from "react-native-reanimated-table";
import { usePaginatedLaunchesPast } from "../../hooks/usePaginatedLaunchesPast";
import { Button as LaunchButton } from "../../components/Button";
import { Launch } from "../../types/launchesPast";
import { setSelectedLaunch } from "../../store/launchSlice";
import { deepGet } from "../../utilities/object";
import { Colors, Fonts } from "../../constants";

interface MissionsListProps {
  isTablet: boolean;
  searchPhrase: string;
}

export const MissionsList = memo<MissionsListProps>(({ isTablet, searchPhrase }) => {
  const dispatch = useDispatch();

  const FILTER_FIELDS = ["mission_name", "rocket_name", "rocket_type", "launch_year"];
  const LAUNCHES_PER_PAGE = 3;

  const [selectedFilterField, setSelectedFilterField] = useState<string>("mission_name");
  const [filterIsOpen, setFilterIsOpen] = useState<boolean>(false);
  const missionsListRef = useRef<ScrollView>(null);
  const [order, setOrder] = useState<"ASC" | "DESC">("ASC");
  const [sortField, setSortField] = useState<string>("launch_year");
  const [offset, setOffset] = useState<number>(0);

  const buildQuery = () => {
    return {
//        find: { "mission_name": "FalconSat" } as unknown as LaunchFind,
        limit: 10,
//      order: order,
//      sort: sort,
    };
  };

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

  useEffect(() => {
    setDisplayedLaunches(launchesData?.launchesPast.filter((launch) => {
      return launch.mission_name.toLowerCase().includes(searchPhrase.toLowerCase());
    }) || []);
    setOffset(0);
  }, [searchPhrase]);

  const selectLaunch = (item: Launch) => {
    dispatch(setSelectedLaunch(item));
    router.push("/App/Ticket");
  };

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

  const loadMore = () => {
    setOffset(offset + 1);
  };

  const filterItemSelected = (field: string) => {
    setSelectedFilterField(field);
    setFilterIsOpen(false);
  };

  const capitalize = (value: string) => {
    return value.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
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
      onContentSizeChange={() => missionsListRef.current?.scrollToEnd({ animated: true })}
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

  if(loadingLaunches) {
    return (
      <View style={styles.missionsListContainer}>
        <Text>Loading flights...</Text>
      </View>
    );
  }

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
});

const styles = StyleSheet.create({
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