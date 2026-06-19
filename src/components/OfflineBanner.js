import { useEffect, useState } from "react";

function OfflineBanner() {

  const [online, setOnline] =
    useState(navigator.onLine);

  useEffect(() => {

    window.addEventListener(
      "online",
      () => setOnline(true)
    );

    window.addEventListener(
      "offline",
      () => setOnline(false)
    );

  }, []);

  return (
    <>
      {
        !online &&
        (
          <div
            style={{
              backgroundColor: "red",
              color: "white",
              padding: "10px"
            }}
          >
            Offline Mode
          </div>
        )
      }
    </>
  );
}

export default OfflineBanner;