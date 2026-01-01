import * as Device from "expo-device";
import { DeviceType } from "expo-device";
import { useEffect, useState } from "react";

export const useIsTablet = (): boolean | null => {
  const [tablet, setTablet] = useState<boolean | null>(null);

  useEffect(() => {
    let isMounted = true;

    Device.getDeviceTypeAsync().then((type) => {
      if(isMounted) {
        setTablet(type === DeviceType.TABLET);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  return tablet;
};