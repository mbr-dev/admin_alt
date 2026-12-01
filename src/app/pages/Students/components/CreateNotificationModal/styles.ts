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
w-full
max-w-lg
flex
flex-col
gap-4
p-4
bg-white
rounded-2xl
border-2
border-[#ec5691]/40

md:p-6
md:gap-5
`;

export const Title = tw.h3`
text-[#f21a6f]
text-xl
font-bold

md:text-2xl
`;

export const StudentName = tw.p`
text-sm
font-medium
text-black

md:text-base
`;

export const Hint = tw.p`
text-mbr-gray-50
text-xs
font-normal

md:text-sm
`;

export const Form = tw.form`
flex
w-full
flex-col
gap-4
`;

export const Field = tw.label`
flex
w-full
flex-col
gap-1
text-sm
font-medium
text-mbr-gray-30
`;

export const Input = tw.input`
w-full
rounded-lg
border
border-mbr-gray-30
bg-white
px-3
py-2
text-sm
font-normal
text-black
outline-none

focus:border-[#ec5691]
`;

export const TextArea = tw.textarea`
w-full
min-h-28
resize-y
rounded-lg
border
border-mbr-gray-30
bg-white
px-3
py-2
text-sm
font-normal
text-black
outline-none

focus:border-[#ec5691]
`;

export const Select = tw.select`
w-full
rounded-lg
border
border-mbr-gray-30
bg-white
px-3
py-2
text-sm
font-normal
text-black
outline-none

focus:border-[#ec5691]
`;

export const Actions = tw.div`
w-full
flex
flex-col-reverse
gap-2

sm:flex-row
sm:justify-end
`;

export const Button = tw.button<{ $variant: "primary" | "secondary" }>`
px-4
py-2
rounded-lg
font-semibold
text-sm
cursor-pointer
disabled:cursor-not-allowed
disabled:opacity-60

${(props) =>
  props.$variant === "primary"
    ? "bg-mbr-green-30 text-white"
    : "bg-mbr-gray-50 text-white"}

md:text-base
md:px-6
md:py-3
`;
