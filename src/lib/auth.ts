import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import connectDB from "./db";
import User from "@/model/user.model";
import bcrypt from "bcryptjs";

// signin logic
// check email if it exist
// then match the password
// if its okay then send the user data

const authOptions: NextAuthOptions = {
    providers: [
        // this is where we define how we login
        // google se login karenge ya email password (also called credential provider) user kar k wesa
        CredentialsProvider({
            // as per the document
            name: "Credential",

            // login kar wate time kitney fields lene hai woh sab is object k andar ayega
            // we need to write the lable and type of the fields
            credentials: {
                email: { label: "Email", type: "text" },
                password: { label: "Passwprd", type: "password" },
            },

            // sign in karne k baad kya kya karna hai ye authorise k andar ata hai
            // like 1st db connect karega, 2nd email and password match karega, 3rd match hone k baad user k details return karega
            async authorize(credentials, req) {
                // ye jo parameter may credentials likha hai wo iske upar wala object hi hai
                // frontend se ko data ayega wo idhar hi store hota hai so access karne k liye :
                const email = credentials?.email;
                const password = credentials?.password;

                if (!email || !password) {
                    throw new Error("Email or password not found");
                }

                // connect db and check if user already exist or not if he does then match password and return details
                const databaseConnection = await connectDB();
                const user = await User.findOne({ email });
                if (!user) {
                    throw new Error("User not found");
                }

                const isPasswordMatch = await bcrypt.compare(password, user.password);

                if (!isPasswordMatch) {
                    throw new Error("Incorrect Password");
                }

                // now if everything is good and user is signed in then just return the object with details you want
                // next will handle it how it should be sent to frontend
                return {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    image: user.image,
                };
            },
        }),

        // now for login with google
        // ab google ka client id aut secret provide karenge
        // end may ! use kiya hai kyu ki nahi tho ye type script error dega bolk ki clientId and secret string hona cahiye
        // ! matlab ye hai ki pakao mat thi hai may string hi dunga dusra value nahi dunga
        // ab ye use kar k google se sign in ho jaye ga
        // === BUT ab google se sign up bhi karna hai  usk liye callbacks may ham ek signIn function banakar uspe ko bhi google ka user hai
        // wo email name aur image use kar k uska new account bana denge ---
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
    ],
    // ab jab ye provides chal jata hai uske baad callbacks chalta hai
    callbacks: {
        // === BUT ab google se sign up bhi karna hai  usk liye callbacks may ham ek signIn function banakar
        // uspe ko bhi google ka user details hai wo email name aur image use kar k uska new account bana denge
        // yo signin sanaga chai account ra user parameter hunxa, ye user wohi nahi hai jo hamne authorize se return kiya tha, ye hamay google se mila hai
        // isliye is pe .id bhi nahi rhega so ye hamey manually dhalna padega
        // first check garyo ki sign in method google ho ki haina,
        // if ho then database connect garyo, check user xa ki nai, if xaina create garyo account usko

        async signIn({ account, user }) {
            if (account?.provider == "google") {
                await connectDB();

                let existUser = await User.findOne({ email: user?.email });

                if (!existUser) {
                    existUser = await User.create({
                        name: user.name,
                        email: user?.email,
                        image: user?.image,
                    });
                    // ye user google se aya hai udhar id nahi hota hai so ham ispage user id ham ko user create kiya tha wo id dhal denge
                    user.id = existUser._id as string;
                }
            }
            // we always need to return true here
            return true;
        },

        // 1st jwt callback : ye jo bhi hamne providers k authorize k andar return kiya hai woh token may dhalne mai help karta hai
        // token cookies may store hota hai, token basically object hai usk andar aur extra field bhi hote hai like
        // token kab create huwa and kab expire hoga
        // ye callback may 2 parameter hote hai token and user, ye user wohi hai jo hamne authorize se return kiya tha.
        // Fir Ab ham ise token may dhalenge
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.name = user.name;
                token.email = user.email;
                token.image = user.image;
            }

            // ab sab dhalne k baad token return kardo
            // aur ab ye user details bhi token mau store hoga

            return token;
        },

        // ab ye jo session hai, wo frontend may access hot hai, token access nahi hota
        // so ab token may jo bhi data hai wo session may dhalna hai
        session({ session, token }) {
            if (session.user) {
                // ye type script .id ko error de raha hai kyu ki session object mai sirf name email aur image hai
                // ham ek new file banak next-auth module mai is session ka jo type Session hai us may id ko bhi define kar denge
                // hover karne pe dikhega uska type aur usmay kya kya hai
                session.user.id = token.id as string;
                session.user.name = token.name;
                session.user.email = token.email;
                session.user.image = token.image as string;
            }

            return session;
        },
    },

    session: {
        // konse method, just 2 method hota hai jwt ya fir database
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60 * 1000, //(in milisecond)
    },
    pages: {
        // now write the page of your sign in
        signIn: "/login",

        // which page you want to go if there is error in signin
        error: "/login",
    },
    secret: process.env.NEXT_AUTH_SECRET,
};

export default authOptions;
