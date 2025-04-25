import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <div className="flex flex-col ">
      <div className="flex gap-2  item-center justify-center">
        here we go agin
      </div>
      <div className="w-full items-center text-center">
        Design & Developed By -
        <Link href="www.github.com/var6" className="text-blue-600 text-center">
          Rishabh Ranjan
        </Link>
      </div>
    </div>
  );
};

export default Footer;
