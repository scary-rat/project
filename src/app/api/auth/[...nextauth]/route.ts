// here for next auth we need to create a file route.ts inside api/auth/[...nextauth]
// then inside lib folder we will customise the authentication as per our requirement and then import it here
// authOptions is the object that needs to be modified and we have created the file inside lib folder

import authOptions from "@/lib/auth";
import NextAuth from "next-auth";

const handler = NextAuth(authOptions);

// as per the document we need to export handler as both get and post function
export { handler as GET, handler as POST };
