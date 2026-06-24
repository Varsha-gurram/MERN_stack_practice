import { Zap } from "lucide-react";

function Hero() {
  return (
    <div className="bg-gray-100 h-100 flex flex-col justify-center items-center text-center px-40 py-60">
        <div>
            
            <button className="bg-white px-6 py-3 flex gap-2 rounded-3xl font-small shadow-sm">
                <Zap/>
          create for fast
        </button>
        </div>
        
      <div className="text-6xl font-semibold p-3">
        One tool to manage contracts and your team
      </div>

      <div className="p-3 max-w-3xl ">
        Clause helps legal teams work faster, smarter and work more
        efficiently, delivering the visibility and data-driven insights
        to mitigate risk and ensure compliance.
      </div>
      <div>
        
      </div>
      <div className="flex gap-4 p-3" >
         <button className="bg-green-900 text-green-200 px-6 py-3 rounded-2xl">
          Start For Free
        </button>
        <button className="bg-white px-6 py-3 rounded-2xl shadow-sm">
          Get a Demo
        </button>
        

       
      </div>
    </div>
  );
}

export default Hero;