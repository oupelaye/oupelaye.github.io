import { OrbitControls, Stage } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

import Model from "./models/grimace-layout";

export default function App() {
  return (
    <div className="flex flex-col h-screen">
      <header className="flex justify-center pt-3 pb-5">
        <img className="w-48" src="/images/logo.svg" />
      </header>

      <div className="flex flex-col xl:flex-row flex-1 mx-8 p-8 gap-8">
        <div className="flex flex-col gap-6 justify-center items-center flex-1 text-white uppercase text-shadow-lg text-center">
          <h1 className="font-black text-5xl sm:text-8xl">Oupelaye!</h1>
          <div className="flex flex-col">
            <h2 className="text-xl font-bold">We Are Oupelaye Studio</h2>
            <h3>An indie game studio from Quebec, Canada</h3>
          </div>
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-8">
              <a href="https://oupelaye.itch.io" target="_blank">
                <img src="/images/itch.svg" />
              </a>
              <a
                href="https://steamcommunity.com/profiles/oupelaye"
                target="_blank"
              >
                <img src="/images/steam.svg" />
              </a>
            </div>
            <div className="flex items-center gap-8">
              <a href="mailto:oupelaye.studio@gmail.com" target="_blank">
                <img src="/images/email.svg" />
              </a>
              <a href="https://youtube.com/@oupelaye.studio" target="_blank">
                <img src="/images/youtube.svg" />
              </a>
              <a href="https://discord.com/invite/3WRcJp28c" target="_blank">
                <img src="/images/discord.svg" />
              </a>
            </div>
          </div>
        </div>
        <div className="relative flex-1 overflow-hidden">
          <Canvas camera={{ position: [0, 1, 8], fov: 60 }}>
            <Stage intensity={0.5} environment="city">
              <Model />
            </Stage>
            <OrbitControls makeDefault />
          </Canvas>
        </div>
      </div>
    </div>
  );
}
