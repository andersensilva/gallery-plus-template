import { Outlet } from "react-router";
import MainHeader from "../components/main-header";
import MainContent from "../components/main-content";

export default function LayoutMain() {
  return (
    <>
      <MainHeader className="mt-9"/>
      <hr />
      <MainContent >
        <Outlet />
      </MainContent>
    </>
  );
}