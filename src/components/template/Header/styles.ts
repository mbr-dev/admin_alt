import tw from "tailwind-styled-components";

export const Container = tw.header`
w-hull
py-3
flex
items-center
justify-center
sticky
top-0
z-[1100]
bg-mbr-red-10
shadow-lg

landscape:py-2

md:py-4

landscape:lg:py-4
`;

export const Header = tw.div`
w-full
flex
justify-between
px-4

md:px-8
`;

export const Menu = tw.div`
flex
items-center
justify-start
gap-2
min-w-0
flex-1

md:gap-4
`;

export const Button = tw.div`
w-[44px]
h-[44px]
flex
items-center
justify-center
cursor-pointer

[&>svg]:text-[44px]
[&>svg]:text-white

md:w-[64px]
md:h-[64px]
md:[&>svg]:text-[58px]

landscape:lg:w-[64px]
landscape:lg:h-[64px]
landscape:lg:[&>svg]:text-[58px]
`;

export const Infos = tw.div`
flex
items-center
gap-4

md:gap-8

landscape:lg:gap-8
`;

export const NotificationButton = tw.button`
relative
flex
h-11
w-11
items-center
justify-center
border-0
bg-transparent
text-white
cursor-pointer

[&>svg]:text-[28px]

focus-visible:outline-none
focus-visible:ring-2
focus-visible:ring-white
focus-visible:rounded-full

md:h-16
md:w-16
md:[&>svg]:text-[36px]
`;

export const NotificationBadge = tw.span`
absolute
right-0
top-0
flex
min-h-5
min-w-5
items-center
justify-center
rounded-full
bg-white
px-1
text-[10px]
font-bold
leading-none
text-mbr-red-10

md:right-1
md:top-1
md:min-h-6
md:min-w-6
md:text-xs
`;

export const Avatar = tw.button`
w-[44px]
h-[44px]
border-2
border-mbr-red-20
bg-white
rounded-full
cursor-pointer

[&>img]:w-full
[&>img]:h-full
[&>img]:object-contain

md:w-[64px]
md:h-[64px]

landscape:lg:w-[64px]
landscape:lg:h-[64px]
`;

export const ButtonExit = tw.div`
w-[32px]
h-[32px]
flex
items-center
justify-center
cursor-pointer

[&>svg]:text-[32px]
[&>svg]:text-white

md:w-[48px]
md:h-[48px]
md:[&>svg]:text-[48px]

landscape:lg:w-[48px]
landscape:lg:h-[48px]
landscape:lg:[&>svg]:text-[48px]
`;