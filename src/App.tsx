import { RouterProvider } from "react-router";
import { Flowbite, ThemeModeScript } from 'flowbite-react';
import customTheme from './utils/theme/custom-theme';
import router from "./routes/Router";
import { AppProvider } from "./context/AppContext";


function App() {

  return (
    <>
      <ThemeModeScript />
      <AppProvider>
        <Flowbite theme={{ theme: customTheme }}>
          <RouterProvider router={router} />
        </Flowbite>
      </AppProvider>
    </>
  );
}

export default App;
