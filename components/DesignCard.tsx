"use client";

import { useState } from "react";

interface DesignCardProps {
  image: string; // 이미지 URL
  title: string; // 네일 디자인 이름
  likes?: number; // 좋아요 수 (옵션)
}

export default function DesignCard({
  image,
  title,
  likes = 0,
}: DesignCardProps) {
  const [likeCount, setLikeCount] = useState(likes);

  const handleLike = () => {
    setLikeCount(likeCount + 1);
  };

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-2">
      {/* 이미지 */}
      <img
        src={image}
        alt={title}
        className="rounded-lg w-full h-48 object-cover"
      />

      {/* 제목 */}
      <p className="mt-2 text-center font-semibold text-gray-800">{title}</p>

      {/* 좋아요 버튼 */}
      <div className="flex justify-center mt-2">
        <button
          onClick={handleLike}
          className="flex items-center gap-1 text-pink-500 hover:text-pink-600"
        >
          ❤️ {likeCount}
        </button>
      </div>
    </div>
  );
}
