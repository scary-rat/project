"use client";
import { SessionProvider } from "next-auth/react";
import React from "react";

// here ({ children }: { children: React.ReactNode }) because ({ children }:  React.ReactNode }) means entire prop is type reactnode
// ({ children }: { children: React.ReactNode }) means from the prop {childern is reactnode}
const ClientProvider = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <SessionProvider>{children}</SessionProvider>
        </div>
    );
};

export default ClientProvider;
