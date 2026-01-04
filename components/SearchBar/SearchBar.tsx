import { FC, useState } from "react";
import { StyleSheet, View, TextInput, GestureResponderEvent } from "react-native";
import { SearchRocketIcon } from "../../assets/vector";
import { Colors, Fonts } from "../../constants";
import { Button } from "../../components/Button";

interface SearchBarProps {
  isTablet: boolean;
  orientation: string;
  searchCallback: (phrase: string) => void;
}

export const SearchBar: FC<SearchBarProps> = ({ isTablet, orientation, searchCallback }) => {
  const [searchPhrase, setSearchPhrase] = useState<string>("");

  return (
    <View style={[styles.searchBar, { flex: isTablet && orientation === "LANDSCAPE" ? 1 : 0 }]}>
      <View style={styles.searchInputContainer}>
        <SearchRocketIcon style={styles.searchRocketIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search for flights"
          value={searchPhrase}
          placeholderTextColor={Colors.background}
          onChangeText={(text) => { setSearchPhrase(text); }}
        />
      </View>
      <Button style={styles.launchButton} white={true} text="Search" onPress={(e: GestureResponderEvent) => searchCallback(searchPhrase)} />
    </View>
  );
};

const styles = StyleSheet.create({
  searchBar: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    margin: 20,
    marginTop: 0,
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
  searchContainer: {
    maxWidth: "100%",
    display: "flex",
    alignItems: "center",
    alignContent: "center", 
  }
});