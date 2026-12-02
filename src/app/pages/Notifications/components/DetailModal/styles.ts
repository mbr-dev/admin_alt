import tw from "tailwind-styled-components";

export const Overlay = tw.div`
fixed
inset-0
z-50
flex
items-center
justify-center
bg-mbr-bg-modal
p-4
`;

export const Dialog = tw.div`
relative
w-full
max-w-lg
max-h-[85vh]
flex
flex-col
gap-4
overflow-y-auto
rounded-2xl
bg-white
p-5
shadow-sm

md:p-6
md:gap-5
`;

export const Header = tw.div`
flex
items-start
gap-3
pr-8
`;

export const Icon = tw.span`
mt-0.5
flex
shrink-0
items-center
justify-center
text-xl
text-[#3470B7]
`;

export const HeaderText = tw.div`
flex
min-w-0
flex-1
flex-col
gap-2
`;

export const Title = tw.h2`
text-base
font-bold
text-[#3A393A]
break-words

md:text-lg
`;

export const Date = tw.time`
text-xs
text-[#3A393A]/60
`;

export const Message = tw.p`
whitespace-pre-wrap
break-words
text-sm
leading-relaxed
text-[#3A393A]/80

md:text-base
`;

export const CloseIconButton = tw.button`
absolute
right-3
top-3
flex
h-8
w-8
items-center
justify-center
rounded-full
border-0
bg-transparent
text-[#3A393A]
cursor-pointer

hover:bg-[#3470B7]/10
focus-visible:outline-none
focus-visible:ring-2
focus-visible:ring-[#3470B7]
`;

export const Footer = tw.div`
flex
justify-end
`;

export const CloseButton = tw.button`
rounded-lg
border-0
bg-[#3470B7]
px-4
py-2
text-sm
font-semibold
text-white
cursor-pointer

hover:opacity-90
focus-visible:outline-none
focus-visible:ring-2
focus-visible:ring-[#3470B7]
focus-visible:ring-offset-2

md:px-6
md:py-3
md:text-base
`;
