"use client";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();
    const session = useSession();
    console.log(session);

    const handleSignIn = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        // for sign in next auth function provide karta hai
        // ismay bus apna konsa method use kiya hai woh bejna hai and wo method k liye required object bhejna hai
        // hamne email pass i.e credentials se login karna hai islie creadentials select kiya fir email aur pass send kar diya
        try {
            const result = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });
            console.log("Logged in");

            // login hone k baad home page pe redirect kar denge
            router.push("/");
            // hamay data result may nahi milega
            // ye next k bulit in method se hi milta hai Session se milta hai
        } catch (error) {
            console.log(error);
        }
    };
    return (
        <div className="min-h-screen flex items-center justify-center bg-black text-white px-4">
            <div className="w-full max-w-md border-2 border-white rounded-2xl p-8 shadow-lg bg-gray-900">
                <h1 className="text-2xl font-semibold text-center mb-6">Login</h1>
                <form className="space-y-6" onSubmit={handleSignIn}>
                    <div>
                        <label className="block mb-1 font-medium">Email</label>
                        <input
                            type="text"
                            placeholder="Enter Email"
                            className="w-full border-b border-white py-2 px-1 bg-gray-900 text-white outline-none placeholder-gray-400"
                            value={email}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setEmail(e.target.value);
                            }}
                        />
                    </div>
                    <div>
                        <label className="block mb-1 font-medium">Password</label>
                        <input
                            type="password"
                            placeholder="Enter Password"
                            className="w-full border-b border-white py-2 px-1 bg-gray-900 text-white outline-none placeholder-gray-400"
                            value={password}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setPassword(e.target.value);
                            }}
                        />
                    </div>

                    <p className="text-sm text-center mt-1">
                        Want To Create an account ?{" "}
                        <span
                            className="text-blue-400 hover:underline cursor-pointer"
                            onClick={(e: React.MouseEvent<HTMLElement>) => router.push("/register")}
                        >
                            Register
                        </span>
                    </p>

                    <button
                        type="submit"
                        className="w-full py-2 cursor-pointer px-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors"
                    >
                        Login
                    </button>
                </form>

                <div className="flex items-center gap-[5px] justify-center my-5">
                    <hr className="flex-grow border-gray-500" />
                    <span>OR</span>
                    <hr className="flex-grow border-gray-500" />
                </div>

                <button
                    className="w-full cursor-pointer flex items-center justify-center gap-2 py-2 px-4 border border-gray-400 rounded-lg bg-white text-black hover:bg-gray-100 transition-colors"
                    onClick={async () => {
                        await signIn("google", {
                            callbackUrl: "/",
                        });
                    }}
                >
                    <FcGoogle />
                    <span>Sign In With Google</span>
                </button>
            </div>
        </div>
    );
}

export default Login;
