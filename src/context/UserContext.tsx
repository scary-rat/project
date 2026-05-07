"use client";
import axios from "axios";
import { useSession } from "next-auth/react";
import React, { useEffect, useState } from "react";
// ye ham abhi context api use karne wale hai
// is pe ham user k details fetch karenge fir ye context api ham layout may jo children hai usko wrap karenge
// fir yeh jo context pe hamne data fetch kiya hai woh throughout the children user kar kaste hai

// user k andar kya kya data hoga woh ham define kardenge pehele hi
// user context type hota hai user aur setUser like user ka data fir usko change karne ka function
type userContextType = {
    user: userType | null | undefined;
    // ye set user may ko parameter hota hai wo khud user hota hai so uska type fir ye setUser function kuch return nahi karta so void
    setUser: (user: userType) => void;
};

// user ka bhi type define karenge
type userType = {
    name: string;
    email: string;
    id: string;
    image?: string;
};

// ab ham react k createcontect k ek contect banaynege aur ue ham useContect hook se dusre jage access kar payenge
// fir ham uska type denge, iske liye ham interface se type denge, data milega toh iska type jo hamne diya wo hoga nahi toh undefined hoga
export const userDataContext = React.createContext<userContextType | undefined>(undefined);

function UserContext({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<userType>();
    const session = useSession();

    const data = {
        user,
        setUser,
    };
    useEffect(() => {
        async function getUser() {
            try {
                const result = await axios.get("/api/auth/user");

                setUser(result.data);

                console.log(result);
            } catch (error) {
                console.log(`Error in getting user ${error}`);
            }
        }

        getUser();
    }, []);
    // ye jo userdatacontext banaya tha woh hamay provide deta hai
    // woh provide pe ham jo value throught access karwala hai woh props may send kar denge fir {children} wrap kardenge
    return <userDataContext.Provider value={data}>{children}</userDataContext.Provider>;
}

export default UserContext;
