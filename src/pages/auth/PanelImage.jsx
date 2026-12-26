import { LoginArt } from "./LoginArt ";
import { SignupArt } from "./SignupArt";

export function PanelImage({ isLogin }) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div
        className={`absolute inset-0 bg-gradient-to-br from-[#0f2419] via-[#1c3d2c] to-[#0a1410] transition-opacity duration-700 ease-in-out ${
          isLogin
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <LoginArt />
      </div>

      <div
        className={`absolute inset-0 bg-gradient-to-br from-[#2d131c] via-[#4a202e] to-[#170c11] transition-opacity duration-700 ease-in-out ${
          isLogin
            ? "opacity-0 pointer-events-none"
            : "opacity-100 pointer-events-auto"
        }`}
      >
        <SignupArt />
      </div>
    </div>
  );
}
