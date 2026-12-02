import tw from "tailwind-styled-components";

export const Blocked = tw.section`
flex-1
w-full
flex
items-center
justify-center
bg-mbr-gray-20
p-4
`;

export const Card = tw.div`
w-full
max-w-lg
flex
flex-col
gap-3
rounded-2xl
bg-white
p-5
shadow-sm

md:p-6
`;

export const Title = tw.h1`
text-xl
font-bold
text-[#3A393A]

md:text-2xl
`;

export const Description = tw.p`
text-sm
leading-relaxed
text-[#3A393A]/80

md:text-base
`;

export const Button = tw.button`
self-start
rounded-lg
border-0
bg-[#E72766]
px-4
py-2
text-sm
font-semibold
text-white
cursor-pointer

hover:opacity-90
focus-visible:outline-none
focus-visible:ring-2
focus-visible:ring-[#E72766]
focus-visible:ring-offset-2

md:px-5
md:py-3
md:text-base
`;

export const Skeleton = tw.div`
flex-1
m-4
rounded-2xl
bg-mbr-gray-40
animate-pulse

md:m-8
`;
