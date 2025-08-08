"use client";
import Navbar from "@/components/Navbar";
import DesignCard from "../components/DesignCard";

export default function Home() {
  return (
    <main className="p-6">
      <Navbar />
      <h1 className="text-3xl font-bold text-pink-500">네일아트 플랫폼</h1>
      <p className="mt-2 text-gray-600">
        예쁜 네일 디자인을 구경하고 예약하세요!
      </p>

      {/* 갤러리 */}
      <section className="mt-6">
        <h2 className="text-xl font-semibold">인기 디자인</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <DesignCard
            image="https://images.unsplash.com/photo-1586973839916-7c54cbb6d276?auto=format&fit=crop&w=800"
            title="핑크 네일"
            likes={12}
          />
          <DesignCard
            image="https://images.unsplash.com/photo-1616627989978-d6a13fd29b31?auto=format&fit=crop&w=800"
            title="화이트 & 블루"
            likes={8}
          />
          <DesignCard
            image="https://images.unsplash.com/photo-1600180758890-fb85f7aee7bf?auto=format&fit=crop&w=800"
            title="프렌치 네일"
            likes={5}
          />
          <DesignCard
            image="https://images.unsplash.com/photo-1606813902913-cf83f6132b45?auto=format&fit=crop&w=800"
            title="네온 네일"
            likes={9}
          />
          <DesignCard
            image="https://images.unsplash.com/photo-1620021753369-f2a5c4e10cc2?auto=format&fit=crop&w=800"
            title="베이지 네일"
            likes={4}
          />
          <DesignCard
            image="https://images.unsplash.com/photo-1616627988755-ec8bfa1d66d4?auto=format&fit=crop&w=800"
            title="글리터 네일"
            likes={7}
          />
        </div>

        {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <DesignCard image="/sample1.jpg" title="핑크 네일" />
          <DesignCard image="/sample2.jpg" title="블루 네일" />
          <DesignCard image="/sample3.jpg" title="프렌치 네일" />
          <DesignCard image="/sample4.jpg" title="젤 네일" />
        </div> */}
      </section>
    </main>
  );
}
