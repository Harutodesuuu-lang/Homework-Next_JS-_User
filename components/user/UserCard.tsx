import Image from "next/image";
import { userType } from "../../types/userType";

type Props = {
  user: userType;
};

const AVATAR_URL =
  "https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg";

export default function UserCard({ user }: Props) {
  return (
    <div className="border rounded-xl p-5 shadow hover:shadow-lg transition bg-white text-center">
      {/* Avatar */}
      <div className="flex justify-center mb-3">
        <Image
          src={AVATAR_URL}
          alt="User Avatar"
          width={80}
          height={80}
          className="rounded-full border"
        />
      </div>

      {/* Name */}
      <h3 className="font-bold text-lg text-gray-800">
        {user.name.firstname} {user.name.lastname}
      </h3>

      {/* Username */}
      <p className="text-sm text-gray-500">@{user.username}</p>

      {/* Info */}
      <div className="mt-3 text-sm text-gray-600 space-y-1">
        <p>
          <span className="font-semibold">Email:</span> {user.email}
        </p>
        <p>
          <span className="font-semibold">Phone:</span> {user.phone}
        </p>
        <p>
          <span className="font-semibold">city:</span> {user.address.city}
        </p>
      </div>
    </div>
  );
}
