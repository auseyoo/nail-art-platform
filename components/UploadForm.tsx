"use client";
import { useState } from "react";

export default function UploadForm() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleUpload = async () => {
    if (!image) return alert("이미지를 선택하세요!");
    alert("Firebase Storage에 업로드 기능 연결 예정!");
  };

  return (
    <div className="mt-6">
      <input type="file" onChange={handleImage} className="mb-4" />
      {preview && (
        <img src={preview} alt="preview" className="w-60 rounded mb-4" />
      )}
      <button
        onClick={handleUpload}
        className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600"
      >
        업로드
      </button>
    </div>
  );
}
