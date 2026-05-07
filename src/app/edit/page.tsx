"use client";
import { userDataContext } from "@/context/UserContext";
import axios from "axios";
import Image from "next/image";
import { useContext, useEffect, useRef, useState } from "react";
import { CgProfile } from "react-icons/cg";

function Page() {
    // session se pehele data fill karenge i.e name aur image
    // const { data } = useSession();
    // const session = useSession();
    // const data = session.data;

    // ham session k bajaye context se data lenge
    const data = useContext(userDataContext);

    const [name, setName] = useState("");
    // fir ham image ek frontend may show karenge aur ek backend may save karenge
    // iskey aur bhi methods hai per ye easiest aur understanding hai per recommened nahi hai
    const [frontendImage, setFrontendImage] = useState("");

    // ye backend pe string k baja pura file hi bhej denge
    const [backendImage, setBackendImage] = useState<File>();

    // image k liye ek file input lengge
    const imageInput = useRef<HTMLInputElement>(null);

    const [loading, setLoading] = useState(false);

    // ab jo session se hamey data mila hai usdata ko fill karenge use effect pe
    useEffect(() => {
        if (data) {
            setName(() => data?.user?.name as string);
            setFrontendImage(() => data?.user?.image as string);
        }
    }, [data]);

    // ab jab ham new image select karenge toh sirf frontend mayh dikhane k liye ham handle image karenge aur path pe set karenge
    const handleImage = (event: React.ChangeEvent<HTMLInputElement>) => {
        // ab jo file ham select karenge woh input k event k target k files k 0th index pe hota hai
        // event.target.files[0] ham nahi kar sakte kyu ki agar user ne files select hi nahi kiya toh
        const files = event.target.files;
        console.log(files);

        // so first ham check karenge ki files select kiya ki nai nagar nahi kiya toh return kardo
        if (!files || files.length === 0) {
            return;
        }

        // agar file select kiya toh use 0th index pe jake access karlo and file may save karlo
        const file = files[0];

        // ab ye complete file backend image may set kardo
        setBackendImage(file);

        // aur string banake us file ko frontend image may set kardo
        setFrontendImage(URL.createObjectURL(file));
    };

    // handle submit function banam
    // yesle chai form ko edit greko data submit garxa
    const handleSubmit = async (event: React.SubmitEvent) => {
        event.preventDefault();
        setLoading(true);

        try {
            // ham directly object bhi send kar sakte hai per ye file jo hai na backendimage woh axios json may ache se nahi send karta
            // so ham formdata banak send karenge
            // form data may manually append karna padta hai
            const formData = new FormData();
            formData.append("name", name);

            if (backendImage) {
                formData.append("file", backendImage);
            }
            // fir woth form data may append kar k axios se send kar denge
            const result = await axios.post("/api/auth/edit", formData);

            data?.setUser(result.data);
            console.log(result);
            setLoading(false);
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white px-4 ">
            <div className="w-full max-w-md border-2 border-white rounded-2xl p-8 shadow-lg">
                <h1 className="text-2xl font-semibold text-center mb-2">Edit Profile</h1>
                <form className="space-y-2 flex flex-col w-full items-center" onSubmit={handleSubmit}>
                    <div
                        className="w-[100px] h-[100px] rounded-full border-2 flex justify-center items-center border-white transition-all hover:border-blue-500 text-white hover:text-blue-500 cursor-pointer overflow-hidden relative"
                        onClick={() => imageInput.current?.click()}
                    >
                        <input type="file" accept="image/*" hidden ref={imageInput} onChange={handleImage} />
                        {frontendImage ? <Image src={frontendImage} fill alt="image" /> : <CgProfile size={22} color="white" />}
                    </div>
                    <div className="w-full ">
                        <label className="block mb-1 font-medium">Name</label>
                        <input
                            type="text"
                            placeholder="Enter Name"
                            className="w-full border-b border-white py-2 px-1 bg-black text-white outline-none placeholder-gray-400"
                            value={name}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(() => e.target.value)}
                        />
                    </div>
                    <button className="w-full py-2 px-4 bg-white cursor-pointer text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors">
                        {loading ? "Saving..." : "Save"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Page;
