import {
  Package,
  RotateCcw,
  SquaresIntersect,
  SquareStop,
} from "lucide-react";

function Partner() {
  return (
    <div className="flex justify-center items-center gap-12 py-16 text-gray-500">
      <div className="w-45 font-medium text-gray-900">
        More than 100+ companies partner
      </div>

      <div className="text-2xl font-semibold">HubSpot</div>

      <div className="flex items-center gap-2">
        <Package/>
        <div className="font-semibold">Dropbox</div>
      </div>

      <div className="flex items-center gap-2">
        <SquareStop/>
        <div className="font-semibold">Square</div>
      </div>

      <div className="flex items-center gap-2">
        <SquaresIntersect/>
        <div className="font-semibold">Intercom</div>
      </div>

      <div className="flex items-center gap-2">
        <RotateCcw/>
        <div className="font-semibold">Grammarly</div>
      </div>
    </div>
  );
}

export default Partner;