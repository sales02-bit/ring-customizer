import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

export default function RingCustomizer() {
  const [material, setMaterial] = useState("gold");
  const [engraving, setEngraving] = useState("DANGBEMANYE");
  const [sideText, setSideText] = useState("DDDT");

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Customize Your Ring</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div>
            <label className="block font-semibold">Material</label>
            <select
              className="w-full border p-2 rounded"
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
            >
              <option value="gold">Gold</option>
              <option value="silver">Silver</option>
              <option value="rose">Rose Gold</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold">Center Engraving</label>
            <input
              type="text"
              className="w-full border p-2 rounded"
              value={engraving}
              onChange={(e) => setEngraving(e.target.value)}
            />
          </div>

          <div>
            <label className="block font-semibold">Side Text</label>
            <input
              type="text"
              className="w-full border p-2 rounded"
              value={sideText}
              onChange={(e) => setSideText(e.target.value)}
            />
          </div>
        </div>

        {/* 3D Preview */}
        <div className="col-span-1 md:col-span-2 bg-white rounded-xl shadow-xl p-4">
          <Canvas className="h-96">
            <ambientLight intensity={1} />
            <directionalLight position={[0, 5, 5]} />
            <mesh rotation={[0.5, 0.5, 0]}>
              <torusGeometry args={[1, 0.4, 16, 100]} />
              <meshStandardMaterial color={
                material === "gold"
                  ? "#FFD700"
                  : material === "silver"
                  ? "#C0C0C0"
                  : "#B76E79"
              } />
            </mesh>
            <OrbitControls />
          </Canvas>
          <p className="text-center mt-2 text-sm text-gray-500">(Sample Ring Preview)</p>
        </div>
      </div>

      {/* Order Form */}
      <div className="mt-8 max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">Order Now</h2>
        <form className="space-y-4">
          <input type="text" placeholder="Name" className="w-full border p-2 rounded" />
          <input type="email" placeholder="Email" className="w-full border p-2 rounded" />
          <textarea placeholder="Notes / Requests" className="w-full border p-2 rounded"></textarea>
          <button type="submit" className="w-full bg-black text-white py-2 rounded hover:bg-gray-800">
            Submit Design
          </button>
        </form>
      </div>
    </div>
  );
}
