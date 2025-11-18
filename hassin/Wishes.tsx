
import React from 'react';

const wishes = [
  {
    name: 'خواهرزاده‌ات',
    message: 'خاله جونم، تولدت هزاران بار مبارک. امیدوارم همیشه شاد و سلامت باشی. خیلی دلم برات تنگ شده!',
  },
  {
    name: 'خانواده',
    message: 'بهترین خاله‌ی دنیا، تولدت مبارک! آرزو می‌کنیم سال جدید زندگیت پر از خنده، سلامتی و موفقیت باشه.',
  },
  {
    name: 'دوستان دور و نزدیک',
    message: 'با آرزوی بهترین‌ها در روز تولدت. امیدواریم به زودی بتونیم از نزدیک ببینیمت و این روز رو کنار هم جشن بگیریم.',
  },
];

const Wishes: React.FC = () => {
  return (
    <section className="my-8">
      <h2 className="text-2xl font-bold text-center text-rose-600 mb-6">آرزوهای قلبی ما</h2>
      <div className="space-y-4">
        {wishes.map((wish, index) => (
          <div key={index} className="bg-white/70 backdrop-blur-sm rounded-xl shadow-md p-5 border-l-4 border-pink-400">
            <p className="text-gray-700 italic">"{wish.message}"</p>
            <p className="text-right font-bold text-pink-500 mt-3">- {wish.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Wishes;
