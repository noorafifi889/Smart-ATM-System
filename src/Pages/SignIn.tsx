import { useState } from "react";
import Button from "../Component/Button";
import Input from "../Component/Input";
import { useNavigate } from "react-router-dom";

export default function SignIn() {
    const navigate = useNavigate();
  const [image, setImage] = useState<string | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [birthday, setBirthday] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
if (
  !firstName ||
  !lastName ||
  !username ||
  !birthday ||
  !password ||
  !confirmPassword
) {
  setError("Please fill in all fields!");
  return;
}

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    const newUser = {
      firstName,
      lastName,
      username,
      birthday,
      password,
      profile_img: image,
    };

    try {
      const response = await fetch(
        "https://690b8b816ad3beba00f56a05.mockapi.io/users",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newUser),
        }
      );
      const data = await response.json();
      console.log("User saved:", data);
navigate("/");
      // alert(" Account Created Successfully!");

      // Clear form
      setFirstName("");
      setLastName("");
      setUsername("");
      setBirthday("");
      setPassword("");
      setConfirmPassword("");
      setImage(null);
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-blue-100">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-[430px] text-center">
        <div className="mb-6">
          <label htmlFor="uploadImg" className="cursor-pointer inline-block">
            <img
              src={
                image || "https://cdn-icons-png.flaticon.com/512/847/847969.png"
              }
              alt="Profile"
              className="w-28 h-28 rounded-full object-cover mx-auto border-4 border-blue-500 shadow-sm hover:scale-105 transition"
            />
          </label>

          <input
            type="file"
            id="uploadImg"
            className="hidden"
            accept="image/*"
            onChange={handleImageUpload}
          />

          <p className="text-gray-500 text-sm mt-2">
            Click the image to upload profile photo
          </p>
        </div>

        <h1 className="text-3xl text-blue-700 font-bold mb-8">
          Smart ATM Sign In
        </h1>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          {/* First & Last Name */}
          <div className="flex gap-4">
            <Input
              type="text"
              placeholder="First Name"
              className="w-1/2"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <Input
              type="text"
              placeholder="Last Name"
              className="w-1/2"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>

          {/* Birthday & Username */}
          <div className="flex gap-4">
            <Input
              type="date"
              className="w-1/2"
              value={birthday}
              onChange={(e) => setBirthday(e.target.value)}
            />
            <Input
              type="text"
              placeholder="Username"
              className="w-1/2"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          {/* Password & Confirm Password */}
          <div className="flex gap-4">
            <Input
              type="password"
              placeholder="Password"
              className="w-1/2"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Input
              type="password"
              placeholder="Confirm Password"
              className="w-1/2"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <Button
            text="Sign In"
            className="w-full mt-4 py-3 text-lg rounded-lg bg-blue-600 hover:bg-blue-500 transition"
          />
          {error && <p className="text-red-500 mt-2">{error}</p>}
        </form>
      </div>
    </div>
  );
}
