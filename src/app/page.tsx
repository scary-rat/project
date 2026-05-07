"use client";
import { signOut } from "next-auth/react";
import { useContext, useState } from "react";
import Image from "next/image";
import { HiPencil } from "react-icons/hi2";
import { useRouter } from "next/navigation";
import { userDataContext } from "@/context/UserContext";

const HomePage = () => {
    // jse ki ham ne bola tha jab ham login karenge then session hay data store ho jayega
    // so ye session ham all around the app use kar sakte hai
    // so ham abhi ye session se user data nikal kar home page banayenge
    // const session = useSession();
    // const data = session.data;
    // console.log(data);

    // abhi hamne context api pe fetch karliya hai so session se data lene ki jarurat nahi hai
    // hamne route banaya hai aur udhar se fetch karlene
    const data = useContext(userDataContext);

    const router = useRouter();

    const [loading, setLoading] = useState(false);

    // we will create sign out function here
    // signout is basically given by next auth itself we just need to call a function in try catch and it auto sign outs thanks to next auth
    const handleSignOut = async () => {
        setLoading(true);
        try {
            await signOut();
            setLoading(false);
        } catch (error) {
            setLoading(false);
            console.log(error);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white px-4 ">
            {data?.user && (
                <div className="w-full max-w-md border-2 border-white rounded-2xl p-8 shadow-lg text-center relative flex flex-col items-center">
                    <HiPencil
                        size={22}
                        color="white"
                        className="absolute right-[20px] top-[20px] cursor-pointer"
                        onClick={() => router.push("/edit")}
                    />
                    {data.user?.image && (
                        <div className="relative w-[200px] h-[200px] rounded-full border-2 border-white overflow-hidden">
                            <Image src={data.user.image} fill alt="userImage" />
                        </div>
                    )}
                    <h1 className="text-2xl font-semibold my-4">Welcome, {data.user?.name}</h1>
                    <button
                        className="w-full py-2 px-4 cursor-pointer bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors"
                        onClick={handleSignOut}
                    >
                        Sign Out
                    </button>
                </div>
            )}
            {!data?.user && <div className="text-white text-2xl">Loading...</div>}
        </div>
    );
};

export default HomePage;
