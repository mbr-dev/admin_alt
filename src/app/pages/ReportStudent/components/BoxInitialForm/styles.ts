import tw from "tailwind-styled-components";

/** A altura acompanha o card do menu. O conteúdo longo rola só aqui dentro. */
export const Box = tw.div`
flex
min-h-0
w-full
overflow-hidden
rounded-2xl
border
border-[#ec5691]/40
bg-white
shadow-sm
`;

export const ScrollArea = tw.div`
relative
min-h-0
min-w-0
flex-1
overflow-y-auto
overflow-x-hidden

[scrollbar-width:thin]
[scrollbar-color:#EC5691_#e9bfd0]

[&::-webkit-scrollbar]:w-[5px]
[&::-webkit-scrollbar-track]:rounded-2xl
[&::-webkit-scrollbar-track]:bg-[#e9bfd0]
[&::-webkit-scrollbar-thumb]:rounded-2xl
[&::-webkit-scrollbar-thumb]:bg-[#EC5691]
`;

export const Topics = tw.div`
flex
flex-col
`;

export const TopicSection = tw.section`
border-b
border-mbr-gray-40
last:border-b-0
`;

export const TopicTitle = tw.h2`
px-4
pt-5
text-sm
font-semibold
uppercase
tracking-wide
text-[#f21a6f]

sm:px-6
sm:text-base
`;

export const QuestionList = tw.div`
flex
flex-col
`;

export const Question = tw.div`
flex
flex-col
gap-1
px-4
py-4

sm:px-6
`;

export const QuestionLabel = tw.p`
m-0
text-sm
font-semibold
text-mbr-gray-30

sm:text-base
`;

export const Answer = tw.p`
m-0
text-sm
leading-relaxed
text-[#3A393A]

sm:text-base
`;

export const EmptyAnswer = tw.p`
m-0
text-sm
italic
text-mbr-gray-50
`;

/** Trilho fixo no componente: scrollbar + um ponto por tópico. */
export const Rail = tw.nav`
relative
flex
h-full
w-8
shrink-0
border-l
border-[#e9bfd0]
bg-[#FDF2F5]
`;

export const Dots = tw.div`
relative
z-10
flex
h-full
w-full
flex-col
items-center
justify-between
py-3
`;

export const Track = tw.span`
pointer-events-none
absolute
bottom-3
left-1/2
top-3
w-[3px]
-translate-x-1/2
rounded-full
bg-[#e9bfd0]
`;

export const Thumb = tw.span`
pointer-events-none
absolute
left-1/2
w-[3px]
-translate-x-1/2
rounded-full
bg-[#EC5691]
`;

export const DotButton = tw.button<{ $active?: boolean }>`
relative
z-10
shrink-0
cursor-pointer
rounded-full
border
border-[#EC5691]
p-0

${(props) => (props.$active ? "h-3.5 w-3.5 bg-[#EC5691]" : "h-2.5 w-2.5 bg-white")}
`;

export const DotLabel = tw.span`
pointer-events-none
absolute
right-6
top-1/2
-translate-y-1/2
whitespace-nowrap
rounded-md
bg-[#3A393A]
px-2
py-1
text-xs
font-medium
text-white
`;

export const StateCard = tw.div`
flex
min-h-0
w-full
items-center
justify-center
overflow-hidden
rounded-2xl
border
border-[#ec5691]/40
bg-white
p-8
text-center
text-sm
text-mbr-gray-50
shadow-sm
`;

export const SkeletonCard = tw.div`
flex
min-h-0
w-full
flex-col
gap-3
overflow-hidden
rounded-2xl
border
border-[#ec5691]/40
bg-white
p-6
animate-pulse
shadow-sm
`;

export const SkeletonLine = tw.div`
h-4
rounded-md
bg-mbr-gray-30
`;
