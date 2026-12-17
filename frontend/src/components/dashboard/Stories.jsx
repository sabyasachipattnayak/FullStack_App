//import React from 'react'
import { useEffect, useState } from "react";
import axios from "axios";

const Stories = () => {
  const token = localStorage.getItem("JWT_TOKEN");

  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8090/posts/me",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
        setCurrentUser(response.data.user);
      } catch (error) {
        console.log("Unable to fetch current user:", error);
      }
    };
    if (token) {
      fetchCurrentUser();
    }

  }, [token]);
  const stories = [
    {
      name: currentUser?.username || "Your Story",
      image: currentUser?.profile_url || "https://i.pravatar.cc/150?img=12",
      own: true
    },
    { name: "subbu", image: "https://randomuser.me/api/portraits/men/45.jpg" },
    { name: "Happy", image: "https://i.pravatar.cc/150?img=47" },
    { name: "Satya", image: "https://i.pravatar.cc/150?img=13" },
    { name: "Krishna", image: "https://i.pravatar.cc/150?img=44" },
    { name: "jeevan", image: "https://i.pravatar.cc/150?img=15" },
    { name: "Rohit", image: "https://randomuser.me/api/portraits/men/91.jpg" },
    { name: "Laxmi", image: "https://randomuser.me/api/portraits/men/85.jpg" },
    { name: "chandan", image: "https://i.pravatar.cc/150?img=45" },
    { name: "sai", image: "https://randomuser.me/api/portraits/men/58.jpg" },
    { name: "swapnil", image: "https://randomuser.me/api/portraits/men/75.jpg" },
  ];
  return (
    <div className="bg-white rounded-2xl border border-slate-100
      p-5 mb-6 overflow-hidden">

      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-slate-800">Stories</h2>
        <button className="text-sm text-purple-600 font-semibold">
          Watch all
        </button>
      </div>

      <div className="flex gap-5 overflow-x-auto pb-2">
        {stories.map((story) => (
          <div key={story.name}
            className="flex flex-col items-center gap-2 min-w-[65px] cursor-pointer">

            <div className={`w-[66px] h-[66px] rounded-full p-[3px]
              ${story.own
                ? "bg-slate-200"
                : "bg-gradient-to-tr from-purple-600 via-pink-500 to-orange-400"}`}>

              <div className="bg-white rounded-full p-[3px] w-full h-full">
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>

            <span className="text-xs text-slate-600 truncate max-w-[70px]">
              {story.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Stories