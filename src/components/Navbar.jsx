import { Volleyball } from "lucide-react";

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white">
      <div className="flex items-center gap-12">
        <div className="flex items-center gap-2">
            <Volleyball/>
          <h1 className="font-semibold text-xl">Clause</h1>
        </div>

        <div className="flex items-center gap-8">
          <div>Solutions</div>
          <div>Customers</div>
          <div>Pricing</div>
        </div>
      </div>

      <div className="flex gap-4" >
        <button className="bg-white px-6 py-3 rounded-2xl shadow-sm">
          Log In
        </button>

        <button className="bg-green-900 text-green-200 px-6 py-3 rounded-2xl">
          Start Now
        </button>
      </div>
    </nav>
  );
}

export default Navbar;