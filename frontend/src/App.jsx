import { useEffect, useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Landing from "./components/Landing";
import CameraScreen from "./components/CameraScreen";
import StripBuilder from "./components/StripBuilder";

function App() {
  const [stage, setStage] = useState("loading");

  // data flowing from camera → strip
  const [sessionData, setSessionData] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStage("landing");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  /* -------------------------
     STAGE ROUTING
     ------------------------- */

  if (stage === "loading") return <LoadingScreen />;

  if (stage === "landing") {
    return <Landing onStart={() => setStage("camera")} />;
  }

  if (stage === "camera") {
    return (
      <CameraScreen
        onDone={(data) => {
          setSessionData(data);
          setStage("strip");
        }}
      />
    );
  }

  if (stage === "strip") {
    return (
      <StripBuilder
        photos={sessionData.photos}
        layout={sessionData.layout}
        stripColor={sessionData.stripColor || "black"}
        pattern={sessionData.pattern || "none"}
        onRetake={() => {
          setSessionData(null);
          setStage("camera");
        }}
      />
    );
  }

  return null;
}

export default App;
