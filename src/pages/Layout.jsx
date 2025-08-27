
import { NavBar } from "../components/NavBar";
import { Outlet } from "react-router-dom";

export const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col items-center">
      <NavBar />
      <main className="flex-1 flex justify-center items-center w-full max-w-6xl px-6">
        <Outlet />
      </main>
    </div>
  );
};
