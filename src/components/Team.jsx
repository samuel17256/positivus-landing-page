import { useState, useEffect } from "react";
import Avatar from "/Picture.png"

const Team = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeamData = async () => {
      try {
        const usersRes = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await usersRes.json();

        const postsRes = await fetch("https://jsonplaceholder.typicode.com/posts");
        const posts = await postsRes.json();

        const merged = users.slice(0, 6).map((user) => {
          const userPost = posts.find((post) => post.userId === user.id);
          return { ...user, post: userPost };
        });

        setTeamMembers(merged);
      } catch (error) {
        console.error("Failed to fetch team data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center mt-16 h-48">
        <p className="text-gray-500 animate-pulse">Loading team...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col mx-auto max-w-7xl mt-16">
      <div className="flex items-center gap-8 py-14">
        <h1 className="bg-[#b9ff66] px-1 text-xl rounded-lg font-medium py-2">
          Team
        </h1>
        <p className="text-sm max-w-sm">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Earum animi
          libero officia?
        </p>
      </div>

      <div className="grid grid-cols-3 gap-8">
        {teamMembers.map((member) => (
          <div
            key={member.id}
            className="flex flex-col px-4 border-t border-l border-r border-b-4 rounded-4xl shadow-md py-4"
          >
            <div className="flex items-center justify-between border-b py-4">
              <div className="flex items-center gap-4">
                <img
                  src={Avatar}
                  alt={member.name}
                  className="object-cover"
                />
                <h1 className="inline-flex items-center flex-col">
                  <span className="font-medium">{member.name}</span>
                  <span className="text-sm text-gray-500">{member.company.catchPhrase}</span>
                </h1>
              </div>
              <div className="mb-16 border rounded-full p-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 0h-14C2.239 0 0 2.239 0 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5V5c0-2.761-2.239-5-5-5zm-11 19H5v-9h3v9zm-1.5-10.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 10.268h-3v-4.5c0-1.073-.021-2.454-1.495-2.454-1.496 0-1.725 1.168-1.725 2.374V19h-3v-9h2.881v1.229h.041c.401-.761 1.381-1.563 2.844-1.563 3.041 0 3.604 2.001 3.604 4.604V19z" />
                </svg>
              </div>
            </div>
            <div className="max-w-2xl text-sm py-2 capitalize">
              {member.post?.body.slice(0, 80)}...
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;