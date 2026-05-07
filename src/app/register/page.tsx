"use client";
import axios from "axios";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        // axios use karenge fetch k liye
        try {
            const result = await axios.post("/api/auth/register", {
                name,
                email,
                password,
                redirect: false,
            });
            console.log(result);

            // register hone k baad home page pe redirect kar denge
            router.push("/login");
        } catch (error: any) {
            console.log(error.response?.data?.message);
        }
    };
    return (
        <div className="min-h-screen flex items-center justify-center bg-black text-white px-4">
            <div className="w-full max-w-md border-2 border-white rounded-2xl p-8 shadow-lg bg-gray-900">
                <h1 className="text-2xl font-semibold text-center mb-6">Register</h1>
                <form className="space-y-6" onSubmit={handleRegister}>
                    <div>
                        <label className="block mb-1 font-medium">Name</label>
                        <input
                            type="text"
                            placeholder="Enter Name"
                            className="w-full border-b border-white py-2 px-1 bg-gray-900 text-white outline-none placeholder-gray-400"
                            value={name}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block mb-1 font-medium">Email</label>
                        <input
                            type="text"
                            placeholder="Enter Email"
                            className="w-full border-b border-white py-2 px-1 bg-gray-900 text-white outline-none placeholder-gray-400"
                            value={email}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block mb-1 font-medium">Password</label>
                        <input
                            type="password"
                            placeholder="Enter Password"
                            className="w-full border-b border-white py-2 px-1 bg-gray-900 text-white outline-none placeholder-gray-400"
                            value={password}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                        />
                    </div>

                    <p className="text-sm text-center mt-1">
                        Already have an account ?{" "}
                        <span className="text-blue-400 hover:underline cursor-pointer">
                            <Link href={"/login"}>login</Link>
                        </span>
                    </p>

                    <button className="w-full py-2 px-4 cursor-pointer bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors">
                        Register
                    </button>
                </form>

                <div className="flex items-center gap-[5px] justify-center my-5">
                    <hr className="flex-grow border-gray-500" />
                    <span>OR</span>
                    <hr className="flex-grow border-gray-500" />
                </div>

                {/* here button may click karne k baad ham bolenge ki ye signIn google se karna hai fir callback url pe home ka link denge
                callback url matlab ki home pe redirect karo after signIn
                */}
                <button
                    className="w-full  cursor-pointer flex items-center justify-center gap-2 py-2 px-4 border border-gray-400 rounded-lg bg-white text-black hover:bg-gray-100 transition-colors"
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

export default Register;
