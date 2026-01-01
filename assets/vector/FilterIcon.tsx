import {StyleProp, ViewStyle} from "react-native";
import { SvgXml } from "react-native-svg";

export function FilterIcon({style}: {style?: StyleProp<ViewStyle>}) {
    return (
        <SvgXml
            style={style}
            xml={`<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1 0C0.448 0 0 0.448 0 1C0 1.552 0.448 2 1 2H17C17.552 2 18 1.552 18 1C18 0.448 17.552 0 17 0H1ZM2 4L7 10V17C7 17.552 7.448 18 8 18H10C10.552 18 11 17.552 11 17V10L16 4H2Z" fill="#193247"/>
</svg>`}
      />
    )
}