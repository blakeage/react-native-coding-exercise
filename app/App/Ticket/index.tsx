import { router } from "expo-router";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TicketPageBackgroundMobile, TicketPageBackground, TicketBackground2, BackButton } from "../../../assets/vector";
import { Button as LaunchButton } from "../../../components/";
import { useIsTablet } from "../../../hooks/useIsTablet";
import { useOrientation } from "../../../hooks/useOrientation";
import { Colors, Fonts } from "../../../constants";
import { Launch } from "../../../types/launchesPast";
import { useSelector } from "react-redux";
import { RootState } from "../../../store/store";

export default function Ticket() {
  const selectedLaunch: Launch | null = useSelector((state: RootState) => state.launch.selectedLaunch);

  const isTablet = useIsTablet();
  const orientation = useOrientation();

  const Ticket: React.FC = () =>  {
    return (
      <View style={[styles.ticketContainer, {
        transform: [{ rotate: isTablet ? orientation === "PORTRAIT" ? "90deg" : "0deg" : "90deg" }, { scale: isTablet ? 1.2 : 0.89 }],
        marginLeft: isTablet && orientation === "PORTRAIT" ? 50 : 0,
      }]}>
        <TicketBackground2 style={styles.ticketBackground} />

        <View style={styles.leftDetailContainer}>
          <View style={styles.missionNameContainer}>
            <Text style={[styles.headingText, {color: Colors.accent}]}>Mission Name</Text>
            <Text style={styles.missionNameText}>{selectedLaunch?.mission_name}</Text>
          </View>
          <View style={styles.rocketDetailsContainer}>
            <View style={{ width: "50%" }}>
              <Text style={[styles.headingText, {color: Colors.accent}]}>Rocket Name</Text>
              <Text style={styles.rocketText}>{selectedLaunch?.rocket?.rocket_name}</Text>
            </View>
            <View style={{ width: "50%" }}>
              <Text style={[styles.headingText, {color: Colors.accent}]}>Rocket Type</Text>
              <Text style={styles.rocketText}>{selectedLaunch?.rocket?.rocket_type.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ")}</Text>
            </View>
          </View>
        </View>

        <View style={styles.rightDetailContainer}>
          <Text style={[styles.headingText, {color: Colors.secondary}]}>Launch Year</Text>
          <Text style={styles.launchYearText}>{selectedLaunch?.launch_year}</Text>
        </View>
      </View>
    )
  }

  if (isTablet === null) {
    return null;
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={StyleSheet.absoluteFill}>
        { isTablet ?
          <TicketPageBackground style={{ zIndex: 50, position: "absolute", transform: [{ rotate: orientation === "PORTRAIT" ? "90deg" : "0deg"}], top: 0, left: 0 }} />
        :
          <TicketPageBackgroundMobile style={{ zIndex: 50, position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }} />
        }
      </View>

      <View style={[styles.content, { justifyContent: isTablet && orientation === "LANDSCAPE" ? "flex-start" : "center" }]}>
        <TouchableOpacity
          activeOpacity={0.55}
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <BackButton />
        </TouchableOpacity>

        {isTablet && orientation === "LANDSCAPE" ?
          <View style={{ position: "relative", width: 663, top: 50, display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <View style={{height: 289}}>
              <Ticket />
            </View>
            <LaunchButton style={styles.printTicketLandscape} white={true} text="Print Ticket" onPress={() => {}} />
          </View>
        :
          <>
            <Ticket />
            <LaunchButton style={[styles.printTicketButton, {}]} white={true} text="Print Ticket" onPress={() => {}} />
          </>
        }
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: {
    zIndex: 500,
    flex: 1,
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  ticketContainer: {
    width: 663,
    height: 249,
    borderRadius: 15,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#FFFFFF",
  },
  ticketBackground: {
    position: "absolute",
    width: "100%",
    height: "100%",
    shadowColor: Colors.offWhite,
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 18,
    zIndex: 600
  },
  printTicketLandscape: {
    width: "25%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    borderRadius: 999,
    height: 30,
    backgroundColor: Colors.primary,
  },
  printTicketButton: {
    borderRadius: 999,
    marginTop: 20,
    height: 30,
    width: "50%",
    backgroundColor: Colors.primary,
    position: "absolute",
    bottom: 25,
  },
  backButton: {
    position: "absolute",
    top: 20,
    left: 20,
    color: Colors.accent
  },
  missionNameContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
  },
  missionNameText: {
    fontSize: 25,
    fontFamily: Fonts.normal,
    color: Colors.accent,
    lineHeight: 27,
  },
  leftDetailContainer: {
    position: "absolute",
    top: 64,
    left: 74,
    width: "50%",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    zIndex: 800
  },
  rocketDetailsContainer: {
    marginTop: 12,
    display: "flex",
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
  },
  rightDetailContainer: {
    position: "absolute",
    width: "16%",
    top: 35,
    right: 20,
    zIndex: 800
  },
  launchYearText: {
    color: Colors.secondary,
    fontFamily: Fonts.normal,
    fontSize: 20,
    lineHeight: 22
  },
  rocketText: {
    fontSize: 13,
    fontFamily: Fonts.normal,
    fontWeight: "400",
    color: Colors.accent
  },
  headingText: {
    fontSize: 11,
    textTransform: "uppercase",
    marginBottom: 4,
    fontWeight: "400",
    fontFamily: Fonts.normal
  },
});
