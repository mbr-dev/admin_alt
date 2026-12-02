import tw from "tailwind-styled-components";

export const Container = tw.div`
flex-1
w-full
flex
flex-col
bg-mbr-gray-20
p-4
gap-4

md:p-8
md:gap-6
`;

export const Title = tw.h1`
text-xl
font-bold
text-[#3A393A]

md:text-2xl
`;

export const List = tw.div`
w-full
flex
flex-col
gap-3
`;

export const Card = tw.button`
w-full
flex
flex-col
items-start
gap-1
rounded-2xl
border-0
bg-white
p-4
text-left
shadow-sm
cursor-pointer

hover:bg-[#3470B7]/5
focus-visible:outline-none
focus-visible:ring-2
focus-visible:ring-[#3470B7]
`;

export const CardTop = tw.div`
w-full
flex
items-start
justify-between
gap-2
`;

export const CardTitle = tw.span`
text-sm
font-bold
text-[#3A393A]
break-words

md:text-base
`;

export const Badge = tw.span`
shrink-0
rounded-full
bg-[#FDEAF0]
px-2
py-1
text-xs
font-semibold
text-[#E72766]
`;

export const Message = tw.p`
w-full
text-sm
text-[#3A393A]/80
break-words
line-clamp-2
`;

export const Date = tw.time`
text-xs
text-[#3A393A]/60
`;

export const Empty = tw.p`
w-full
rounded-2xl
bg-white
px-4
py-10
text-center
text-sm
text-[#3A393A]/70
`;

export const SkeletonList = tw.div`
w-full
flex
flex-col
gap-3
`;

export const SkeletonCard = tw.div`
w-full
h-24
rounded-2xl
bg-mbr-gray-40
animate-pulse
`;

export const PaginationWrap = tw.div`
w-full
flex
justify-center
`;
