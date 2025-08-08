export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 shadow-md bg-white">
      <h1 className="text-xl font-bold text-pink-500">NailArt</h1>
      <div className="flex gap-4">
        <a href="/" className="hover:text-pink-400">
          홈
        </a>
        <a href="/upload" className="hover:text-pink-400">
          디자인 업로드
        </a>
        <a href="/profile" className="hover:text-pink-400">
          마이페이지
        </a>
      </div>
    </nav>
  );
}
