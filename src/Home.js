import Navbar from "./components/Navbar";
import Title from "./components/Title";
export default function Home({ theme, changeTheme, activeSection}){
    return (
      <>

        <Navbar
          theme={theme}
          changeTheme={changeTheme}
          activeSection={activeSection}
        />
        <Title />
      </>
    );
}