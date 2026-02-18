"use client";
import { UserButton, useUser } from "@clerk/nextjs";
import Link from "next/link";

const Navbar = () => {
  const { user } = useUser();
  return (
    <div className="w-full h-16 bg-gray-800 text-white flex items-center space-x-5 justify-end px-4">
      {user ? (
        <>
          <h1>{user?.fullName}</h1>
          <UserButton />
        </>
      ) : (
        <>
          <Link href={"/login"} className="px-4 py-2 bg-blue-500 text-white ">
            SignIn
          </Link>
          <Link
            href={"/signup"}
            className="px-4 py-2 bg-gray-700 text-white  ml-2"
          >
            SignUp
          </Link>
        </>
      )}
    </div>
  );
};

export default Navbar;
