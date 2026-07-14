import { SignInButton } from "@clerk/clerk-react";
import { HeartPlus, RotateCw } from "lucide-react";

export const CardSubmitButtons = ({ isPending, isFavorite }) => {
  return (
    <button>
      {isPending ? (
        <RotateCw className="animate-spin" />
      ) : isFavorite ? (
        <HeartPlus
          className="hover:scale-110 hover:duration-300"
          fill="red"
          size={28}
          stroke="white"
        />
      ) : (
        <HeartPlus
          className="hover:scale-110 hover:duration-300"
          fill="black"
          fillOpacity="40%"
          size={28}
          stroke="white"
        />
      )}
    </button>
  );
};

export const CardSingInButtons = () => {
  return (
    <div>
      <SignInButton mode="modal">
        <button>
          <HeartPlus
            className="hover:scale-110 hover:duration-300"
            fill="black"
            fillOpacity="40%"
            size={28}
            stroke="white"
          />
        </button>
      </SignInButton>
    </div>
  );
};
