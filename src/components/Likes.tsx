import { ThumbsUp } from "lucide-react";
import { useState } from "react";

const Likes = () => {
  const [likes, setLikes] = useState(0);

  const handleClick = () => {
    setLikes((prev) => prev + 1);
  };

  return (
    <div className="mt-6 flex items-center gap-4 cursor-pointer select-none">
      <div className="flex items-center gap-1">
        <div className="w-[3ch] p-1 bg-blue-400 flex items-center justify-center">
          {likes}
        </div>
        <p>like(s)</p>
      </div>
      <p
        onClick={handleClick}
        className="flex items-center gap-2 border p-1 w-fit"
      >
        Like
        <ThumbsUp />
      </p>
    </div>
  );
};

export default Likes;
