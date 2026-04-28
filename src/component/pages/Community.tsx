import React from "react";
import AppLayout from "../layout/AppLayout";
import details from "../../../userdb.json";

export default function Community() {
  return (
    <div>
      <AppLayout>
        <div className="main p-10">
          <div className="sub-title flex flex-col justify-center items-center gap-6">
            <h1 className="text-4xl font-extrabold text-white tracking-tight drop-shadow-md">
              Welcome To The Fishing Community!!
            </h1>
            <p className="text-lg text-gray-200 max-w-xl text-center">
              Join the community and enjoy window fishing!!
            </p>

            <div className="post-area grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-[1600px] mx-auto">
              {details.map((detail) => (
                <div
                  key={detail.id}
                  className="post group bg-white border rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="post-head flex items-center gap-3 p-4 border-b bg-gray-50">
                    <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-blue-500 shadow-sm">
                      <img
                        src={detail.profile}
                        alt="profile"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className="font-semibold text-gray-800">
                      {detail.name}
                    </span>
                  </div>

                  <div className="post-content flex flex-col">
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <img
                        src={detail.post}
                        alt="post"
                        className="h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                      />

                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-lg font-semibold">
                        View Post
                      </div>
                    </div>

                    <div className="p-4">
                      <p className="text-gray-700 leading-relaxed">
                        {detail.descrption}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AppLayout>
    </div>
  );
}
